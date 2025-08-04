import {
  BreadcrumbGroup,
  Container,
  ContentLayout,
  Header,
  Link,
} from "@cloudscape-design/components";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { trpc } from "../client";
import CustomAppLayout from "../CustomAppLayout";

export default function Home() {
  const navigate = useNavigate();
  const { data, isPending } = useQuery(trpc.cluster.default.queryOptions());

  useEffect(() => {
    if (!isPending && !data) {
      navigate("/setup");
    }
  }, [data, isPending]);

  console.log(data);

  return (
    <CustomAppLayout
      breadcrumbs={
        <BreadcrumbGroup items={[{ text: "StackBot", href: "/" }]} />
      }
      content={
        <ContentLayout
          header={
            <Header variant="h1" info={<Link variant="info">Info</Link>}>
              Page header
            </Header>
          }
        >
          <Container
            header={
              <Header variant="h2" description="Container description">
                Container header
              </Header>
            }
          >
            <div className="contentPlaceholder" />
          </Container>
        </ContentLayout>
      }
    />
  );
}
