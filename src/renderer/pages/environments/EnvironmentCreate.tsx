import {
  AppLayout,
  BreadcrumbGroup,
  Container,
  Form,
  FormField,
  Header,
  Select,
  SelectProps,
  SideNavigation,
  SpaceBetween,
  Tiles,
} from "@cloudscape-design/components";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { trpc } from "../../client";
import RepositoryConnectModal from "./RepositoryConnectModal";
import CustomAppLayout from "../../CustomAppLayout";

interface FormData {
  serviceType: string;
  repository: SelectProps.Option;
}

const serviceTypes = [
  {
    value: "nodejs",
    label: "Node.js",
    description:
      "Deploy a Node.js application using JavaScript or TypeScript.",
  },
  {
    value: "python",
    label: "Python",
    description: "Deploy a Python application.",
  },
  {
    value: "docker",
    label: "Docker",
    description:
      "Deploy a containerized image application.",
  },
  {
    value: "postgresql",
    label: "PostgreSQL",
    description: "Deploy a PostgreSQL database.",
  },
  {
    value: "mysql",
    label: "MySQL",
    description: "Deploy a MySQL database.",
  },
  {
    value: "mongodb",
    label: "MongoDB",
    description: "Deploy a MongoDB database.",
  },
];

export default function EnvironmentCreate() {
  const { control, setValue, watch, handleSubmit } = useForm<FormData>({
    defaultValues: {
      serviceType: serviceTypes[0].value,
      repository: {
        label: "",
        value: "",
      },
    },
  });

  const { data: repositories } = useQuery(trpc.repository.index.queryOptions());

  const [modalOpen, setModalOpen] = useState(false);

  const repository = watch("repository");

  useEffect(() => {
    if (repository.value === "new") {
      setModalOpen(true);
      setValue("repository", {
        label: "",
        value: "",
      });
    }
  }, [repository]);

  return (
    <CustomAppLayout
      breadcrumbs={
        <BreadcrumbGroup items={[{ text: "StackBot", href: "/" }]} />
      }      
      content={
        <Form
          header={
            <Header
              variant="h2"
              description="Define the services that will run on your new environment"
            >
              Setup your environment
            </Header>
          }
        >
          <SpaceBetween size="xl">
            <Container header={<Header>Select your service type</Header>}>
              <SpaceBetween size="l">
                <FormField label="Service type" stretch>
                  <Controller
                    control={control}
                    name="serviceType"
                    render={({ field: { value, onChange } }) => (
                      <Tiles
                        value={value}
                        onChange={({ detail }) => onChange(detail.value)}
                        items={serviceTypes}
                      />
                    )}
                  />
                </FormField>
              </SpaceBetween>
            </Container>

            <RepositoryConnectModal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
            />

            <Container header={<Header>Service details</Header>}>
              <SpaceBetween size="l">
                <FormField label="Repository" stretch>
                  <Controller
                    control={control}
                    name="repository"
                    render={({ field: { value, onChange, onBlur } }) => (
                      <Select
                        selectedOption={value}
                        onChange={({ detail }) =>
                          onChange(detail.selectedOption)
                        }
                        onBlur={onBlur}
                        options={[
                          {
                            label: "Connect new repository",
                            value: "new",
                            description:
                              "Enter the credentials to your new repository",
                          },
                          ...(repositories?.map((repository) => ({
                            label: repository.address,
                            value: repository.id.toString(),
                          })) || []),
                        ]}
                        filteringType="auto"
                        placeholder="Select a repository"
                      />
                    )}
                  />
                </FormField>
              </SpaceBetween>
            </Container>
          </SpaceBetween>
        </Form>
      }
    />
  );
}
