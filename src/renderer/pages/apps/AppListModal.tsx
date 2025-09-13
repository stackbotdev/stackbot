import { Button, Header, Modal } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";
import Cards from "@cloudscape-design/components/cards";
import SpaceBetween from "@cloudscape-design/components/space-between";
import InstallAppModal from "./InstallAppModal";

interface App {
  id: string;
  name: string;
  description: string;
}

export default function AppListModal() {
  return (
    <>
      <InstallAppModal />

      <Modal
        visible={false}
        header={<Header variant="h1">Install new app</Header>}
      >
        <Cards<App>
          cardDefinition={{
            header: (item) => item.name,
            sections: [
              {
                id: "description",
                content: (item) => item.description,
              },
              {
                id: "actions",
                content: (item) => (
                  <div style={{ position: "absolute", bottom: 10, right: 10 }}>
                    <Button variant="primary">
                      Install
                    </Button>
                  </div>
                ),
              },
            ],
          }}
          cardsPerRow={[{ cards: 1 }, { minWidth: 500, cards: 2 }]}
          items={[
            {
              id: "percona-everest",
              name: "Percona Everest",
              description:
                "Percona Everest is a PostgreSQL, MySQL and MongoDB database management system.",
            },
            {
              id: "gh-actions-runner",
              name: "GitHub Actions Runner",
              description:
                "GitHub Actions Runner is a tool that allows you to run GitHub Actions workflows on your own infrastructure.",
            },
          ]}
          trackBy="id"
          visibleSections={["description", "actions"]}
          empty={
            <Box margin={{ vertical: "xs" }} textAlign="center" color="inherit">
              <SpaceBetween size="m">
                <b>No apps found</b>
              </SpaceBetween>
            </Box>
          }
        />
      </Modal>
    </>
  );
}
