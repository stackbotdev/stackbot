import { Box, BreadcrumbGroup, Spinner } from "@cloudscape-design/components";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ClusterInput } from "../../../configSchema";
import { trpc } from "../../client";
import CustomAppLayout from "../../CustomAppLayout";
import ClusterForm from "./ClusterForm";
import { useNavigate } from "react-router";

export default function ClusterEdit() {
  const { data: cluster, isPending } = useQuery({
    ...trpc.cluster.default.queryOptions(),
  });

  const { mutateAsync: createCluster } = useMutation({
    ...trpc.cluster.create.mutationOptions(),
  });

  const { mutateAsync: updateCluster } = useMutation({
    ...trpc.cluster.update.mutationOptions(),
  });

  const onSubmit = async (data: ClusterInput) => {
    if (!cluster) {
      await createCluster(data);
    } else {
      await updateCluster({ id: cluster.id, ...data });
    }
  };

  return (
    <CustomAppLayout
      breadcrumbs={
        <BreadcrumbGroup
          items={[
            { text: "Home", href: "#/" },
            { text: "Apps", href: "#/apps" },
          ]}
        />
      }
      content={
        isPending ? (
          <Box textAlign="center" padding="l">
            <Spinner size="large" />
          </Box>
        ) : (
          <ClusterForm defaultValues={cluster} onSubmit={onSubmit} />
        )
      }
    />
  );
}
