import {
  BreadcrumbGroup
} from "@cloudscape-design/components";
import CustomAppLayout from "../../CustomAppLayout";
import EnvironmentsTable from "./EnvironmentsTable";

export default function Environments() {
  return (
    <CustomAppLayout
      breadcrumbs={
        <BreadcrumbGroup items={[{ text: "StackBot", href: "/" }]} />
      }
      content={<EnvironmentsTable />}
    />
  );
}
