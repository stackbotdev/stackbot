import hetzner from "@api/hetzner";
import z from "zod";
import { publicProcedure, router } from "../trpc";
import { sortBy } from "lodash";

async function getDatacenters(apiToken: string, region: string) {
  const result = await hetzner.auth(apiToken).list_datacenters();

  return result.data.datacenters.filter(
    (datacenter) => datacenter.location.network_zone === region
  );
}

export const hetznerRouter = router({
  locations: publicProcedure
    .input(z.object({ apiToken: z.string() }))
    .query(async ({ input }) => {
      const result = await hetzner.auth(input.apiToken).list_locations();

      return result.data.locations;
    }),

  datacenters: publicProcedure
    .input(z.object({ apiToken: z.string(), region: z.string() }))
    .query(async ({ input }) => {
      return await getDatacenters(input.apiToken, input.region);
    }),

  instanceTypes: publicProcedure
    .input(z.object({ apiToken: z.string(), region: z.string() }))
    .query(async ({ input }) => {
      const datacenters = await getDatacenters(input.apiToken, input.region);

      return sortBy(
        (
          await hetzner.auth(input.apiToken).list_server_types()
        ).data.server_types
          .filter((serverType) => serverType.architecture === "x86")
          .map((serverType) => {
            return {
              ...serverType,
              available: datacenters.some((datacenter) =>
                datacenter.server_types.available.includes(serverType.id)
              ),
            };
          }),
        (serverType) => {
          if (serverType.cpu_type === "shared") {
            return Number(serverType.prices?.[0].price_monthly.net || 0);
          } else {
            return (
              Number(serverType.prices?.[0].price_monthly.net || 0) + 1000000000
            );
          }
        }
      );
    }),
});
