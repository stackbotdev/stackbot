import { publicProcedure, router } from "../trpc";
import artifacts from "@api/artifacthub";
import { z } from "zod";
import { readConfig } from "../config";
import { getValues } from "../tofu";
import * as k8s from "@kubernetes/client-node";

export const chartsRouter = router({
  list: publicProcedure
    .input(
      z.object({
        search: z.string().default(""),
        page: z.number().default(1),
        perPage: z.number().default(20),
      })
    )
    .query(async ({ input }) => {
      const response = await artifacts.searchPackages({
        ts_query_web: input.search,
        facets: false,
        offset: (input.page - 1) * input.perPage,
        limit: input.perPage,
      });

      return {
        data: { packages: response.data.packages ?? [] },
        total: response.headers.get("Pagination-Total-Count"),
      };
    }),

  get: publicProcedure
    .input(
      z.object({
        repository: z.string(),
        package: z.string(),
      })
    )
    .query(async ({ input }) => {
      const response = await artifacts.getHelmPackageDetails({
        repoName: input.repository,
        packageName: input.package,
      });

      return {
        data: response.data,
      };
    }),

  release: publicProcedure
    .input(
      z.object({
        release: z.object({
          name: z.string(),
          namespace: z.string(),
          values: z.string(),
        }),
        chart: z.object({
          name: z.string(),
          version: z.string(),
        }),
        repository: z.object({
          name: z.string(),
          url: z.string(),
        }),
      })
    )
    .mutation(async ({ input }) => {
      const config = await readConfig();
      const defaultCluster = config.clusters.shift();

      if (!defaultCluster) {
        throw new Error("No default cluster found");
      }

      const values = await getValues(defaultCluster);
      const kc = new k8s.KubeConfig();
      kc.loadFromString(values.kubeconfig.value);
      const k8sApi = kc.makeApiClient(k8s.CustomObjectsApi);

      try {
        await k8sApi.getNamespacedCustomObject({
          group: "source.toolkit.fluxcd.io",
          version: "v1",
          namespace: "flux-system",
          plural: "helmrepositories",
          name: input.repository.name,
        });
      } catch (e) {
        if (e instanceof k8s.ApiException && e.code === 404) {
          console.log("Repository not found, creating...");

          await k8sApi.createNamespacedCustomObject({
            group: "source.toolkit.fluxcd.io",
            version: "v1",
            namespace: "flux-system",
            plural: "helmrepositories",
            body: {
              apiVersion: "source.toolkit.fluxcd.io/v1",
              kind: "HelmRepository",
              metadata: {
                name: input.repository.name,
                namespace: "flux-system",
              },

              spec: {
                interval: "5m",
                url: input.repository.url,
              },
            },
          });
        } else {
          throw e;
        }
      }

      try {
        console.log("Creating release...");
        const release = await k8sApi.createNamespacedCustomObject({
          group: "helm.toolkit.fluxcd.io",
          version: "v2",
          namespace: "flux-system",
          plural: "helmreleases",
          body: {
            apiVersion: "helm.toolkit.fluxcd.io/v2",
            kind: "HelmRelease",
            metadata: {
              name: input.release.name,
              namespace: "flux-system",
            },
            spec: {
              interval: "10m",
              timeout: "5m",
              releaseName: input.release.name,
              values: input.release.values,
              targetNamespace: input.release.namespace,
              install: {
                createNamespace: true,
                remediation: {
                  retries: 3,
                },
              },
              upgrade: {
                remediation: {
                  retries: 3,
                },
              },
              chart: {
                spec: {
                  chart: input.chart.name,
                  version: input.chart.version,
                  interval: "5m",
                  sourceRef: {
                    kind: "HelmRepository",
                    name: input.repository.name,
                  },
                },
              },
            },
          },
        });

        console.log(release);
      } catch (e) {
        console.error(e);
      }
    }),
});
