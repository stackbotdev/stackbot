import { ButtonDropdown, Link } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";
import Button from "@cloudscape-design/components/button";
import Header from "@cloudscape-design/components/header";
import Pagination from "@cloudscape-design/components/pagination";
import SpaceBetween from "@cloudscape-design/components/space-between";
import Table from "@cloudscape-design/components/table";
import TextFilter from "@cloudscape-design/components/text-filter";

export default function EnvironmentsTable() {
  return (
    <Table
      renderAriaLive={({ firstIndex, lastIndex, totalItemsCount }) =>
        `Displaying items ${firstIndex} to ${lastIndex} of ${totalItemsCount}`
      }
      sortingDisabled
      columnDefinitions={[
        {
          id: "variable",
          header: "Variable name",
          cell: (item) => <Link href="#">{item.name}</Link>,
          sortingField: "name",
          isRowHeader: true,
        },
        {
          id: "value",
          header: "Text value",
          cell: (item) => item.alt,
          sortingField: "alt",
        },
        {
          id: "type",
          header: "Type",
          cell: (item) => item.type,
        },
        {
          id: "description",
          header: "Description",
          cell: (item) => item.description,
        },
      ]}
      columnDisplay={[
        { id: "variable", visible: true },
        { id: "value", visible: true },
        { id: "type", visible: true },
        { id: "description", visible: true },
      ]}
      enableKeyboardNavigation
      items={[
        {
          name: "Item 1",
          alt: "First",
          description: "This is the first item",
          type: "1A",
          size: "Small",
        },
        {
          name: "Item 2",
          alt: "Second",
          description: "This is the second item",
          type: "1B",
          size: "Large",
        },
        {
          name: "Item 3",
          alt: "Third",
          description: "-",
          type: "1A",
          size: "Large",
        },
        {
          name: "Item 4",
          alt: "Fourth",
          description: "This is the fourth item",
          type: "2A",
          size: "Small",
        },
        {
          name: "Item 5",
          alt: "-",
          description: "This is the fifth item with a longer description",
          type: "2A",
          size: "Large",
        },
        {
          name: "Item 6",
          alt: "Sixth",
          description: "This is the sixth item",
          type: "1A",
          size: "Small",
        },
      ]}
      loadingText="Loading resources"
      trackBy="name"
      empty={
        <Box margin={{ vertical: "xs" }} textAlign="center" color="inherit">
          <SpaceBetween size="m">
            <b>No resources</b>
            <Button>Create resource</Button>
          </SpaceBetween>
        </Box>
      }
      filter={
        <TextFilter
          filteringPlaceholder="Find resources"
          filteringText=""
          countText="0 matches"
        />
      }
      header={
        <Header
          variant="h1"
          counter={"(10)"}
          actions={
            <SpaceBetween direction="horizontal" size="xs">
              <Button variant="primary" href="#/environments/create">
                Create environment
              </Button>
            </SpaceBetween>
          }
        >
          Environments
        </Header>
      }
      pagination={<Pagination currentPageIndex={1} pagesCount={2} />}
    />
  );
}
