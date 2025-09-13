import { BreadcrumbGroup } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";
import Button from "@cloudscape-design/components/button";
import Cards from "@cloudscape-design/components/cards";
import Header from "@cloudscape-design/components/header";
import SpaceBetween from "@cloudscape-design/components/space-between";
import * as React from "react";
import CustomAppLayout from "../../CustomAppLayout";
import AppListModal from "./AppListModal";

interface AppInstalletion {
  id: string;
  name: string;
  appName: string;
  appDescription: string;
}

export default function Apps() {
  const [selectedItems, setSelectedItems] = React.useState<AppInstalletion[]>(
    []
  );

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
        <>
          <AppListModal />
          <Header variant="h1">Apps</Header>

          <Cards<AppInstalletion>
            onSelectionChange={({ detail }) =>
              setSelectedItems(detail?.selectedItems ?? [])
            }
            selectedItems={selectedItems}
            ariaLabels={{
              itemSelectionLabel: (e, i) => `select ${i.name}`,
              selectionGroupLabel: "Item selection",
            }}
            cardDefinition={{
              header: (item) => item.appName,
              sections: [
                {
                  id: "description",
                  header: "Installation id",
                  content: (item) => item.name,
                },
                {
                  id: "description",
                  content: (item) => item.appDescription,
                },
              ],
            }}
            cardsPerRow={[{ cards: 1 }, { minWidth: 500, cards: 2 }]}
            items={[]}
            loadingText="Loading resources"
            selectionType="multi"
            trackBy="name"
            visibleSections={["description", "type", "size"]}
            empty={
              <Box
                margin={{ vertical: "xs" }}
                textAlign="center"
                color="inherit"
              >
                <SpaceBetween size="m">
                  <b>No apps installed</b>
                  <Button variant="primary">Install app</Button>
                </SpaceBetween>
              </Box>
            }
          />
        </>
      }
    />
  );
}
