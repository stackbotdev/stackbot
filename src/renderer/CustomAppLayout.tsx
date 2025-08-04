import { AppLayout, SideNavigation } from "@cloudscape-design/components";

export default function CustomAppLayout({
  content,
  breadcrumbs,
}: {
  content: React.ReactNode;
  breadcrumbs: React.ReactNode;
}) {
  return (
    <AppLayout
      breadcrumbs={breadcrumbs}
      navigationOpen={true}
      navigation={
        <SideNavigation
          header={{
            href: "#/",
            text: "StackBot",
          }}
          items={[
            { type: "link", text: `Environments`, href: `#/environments` },
            { type: "link", text: `Sync`, href: `#/sync` },
          ]}
        />
      }
      toolsHide
      content={content}
    />
  );
}
