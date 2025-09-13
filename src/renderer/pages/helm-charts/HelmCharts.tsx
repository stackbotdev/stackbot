import { BreadcrumbGroup, Link } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";
import Button from "@cloudscape-design/components/button";
import Cards from "@cloudscape-design/components/cards";
import CollectionPreferences from "@cloudscape-design/components/collection-preferences";
import Header from "@cloudscape-design/components/header";
import Pagination from "@cloudscape-design/components/pagination";
import SpaceBetween from "@cloudscape-design/components/space-between";
import TextFilter from "@cloudscape-design/components/text-filter";
import { useQuery } from "@tanstack/react-query";
import { useQueryState } from "nuqs";
import { trpc } from "../../client";
import CustomAppLayout from "../../CustomAppLayout";
import { useDebounce } from "@uidotdev/usehooks";
import InstallChartModal from "./InstallChartModal";
import { useState } from "react";
import { Chart } from "./InstallChartModal";

export default function HelmCharts() {
  const [page, setPage] = useQueryState("page", { defaultValue: "1" });
  const [search, setSearch] = useQueryState("search", { defaultValue: "" });
  const [installChart, setInstallChart] = useState<Chart | null>(null);

  const debouncedSearch = useDebounce(search, 500);
  const { data, error, isLoading } = useQuery(
    trpc.charts.list.queryOptions({
      search: debouncedSearch,
      page: Number(page),
      perPage: 20,
    })
  );

  return (
    <CustomAppLayout
      breadcrumbs={
        <BreadcrumbGroup
          items={[{ text: "Helm Charts", href: "#/helm-charts" }]}
        />
      }
      content={
        <>
          <InstallChartModal
            visible={Boolean(installChart)}
            onDismiss={() => setInstallChart(null)}
            chart={installChart}
          />

          <Cards
            stickyHeader
            cardsPerRow={[{ cards: 1 }, { minWidth: 500, cards: 2 }]}
            items={data?.data?.packages ?? []}
            loading={isLoading}
            loadingText="Loading charts"
            trackBy="package_id"
            visibleSections={["actions", "description"]}
            ariaLabels={{
              itemSelectionLabel: (e, i) => `select ${i.name}`,
              selectionGroupLabel: "Item selection",
            }}
            cardDefinition={{
              header: (item) => (
                <Box>
                  <Link
                    href={`https://artifacthub.io/packages/helm/${item.repository.name}/${item.name}`}
                    target="_blank"
                    fontSize="heading-m"
                  >
                    {item.name}
                  </Link>

                  <Box float="right">
                    <Button
                      variant="primary"
                      onClick={() => setInstallChart(item)}
                    >
                      Install
                    </Button>
                  </Box>
                </Box>
              ),
              sections: [
                {
                  id: "description",
                  header: "Description",
                  content: (item) => item.description,
                },
              ],
            }}
            empty={
              <Box
                margin={{ vertical: "xs" }}
                textAlign="center"
                color="inherit"
              >
                <SpaceBetween size="m">
                  <b>No charts found</b>
                </SpaceBetween>
              </Box>
            }
            filter={
              <TextFilter
                filteringPlaceholder="Find charts"
                filteringText={search}
                onChange={({ detail }) => setSearch(detail.filteringText)}
              />
            }
            header={
              <Header counter={`${data ? `(${data?.total})` : ""}`}>
                Charts
              </Header>
            }
            pagination={
              <Pagination
                currentPageIndex={Number(page)}
                pagesCount={Math.ceil(Number(data?.total) / 20)}
                onChange={({ detail }) =>
                  setPage(detail.currentPageIndex.toString())
                }
              />
            }
            preferences={
              <CollectionPreferences
                title="Preferences"
                confirmLabel="Confirm"
                cancelLabel="Cancel"
                preferences={{
                  pageSize: 6,
                  visibleContent: ["description", "type", "size"],
                }}
                pageSizePreference={{
                  title: "Page size",
                  options: [
                    { value: 6, label: "6 charts" },
                    { value: 12, label: "12 charts" },
                  ],
                }}
                visibleContentPreference={{
                  title: "Select visible content",
                  options: [
                    {
                      label: "Main distribution properties",
                      options: [
                        {
                          id: "description",
                          label: "Description",
                        },
                        { id: "type", label: "Type" },
                        { id: "size", label: "Size" },
                      ],
                    },
                  ],
                }}
              />
            }
          />
        </>
      }
    />
  );
}
