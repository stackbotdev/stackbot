import Stream, { on } from "stream";
import z from "zod";
import { ClusterRepository } from "../data-source";
import run from "../renderer/run";
import { publicProcedure, router } from "../trpc";

export const clusterRouter = router({
  default: publicProcedure.query(() => ClusterRepository.findOneBy({})),
  create: publicProcedure
    .input(
      z.object({
        provider: z.enum(["hetzner"]),
        apiKey: z.string(),
        controlPlaneInstanceType: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      await ClusterRepository.save(ClusterRepository.create(input));
    }),

  sync: publicProcedure
    .input(
      z.object({
        id: z.number(),
      })
    )
    .subscription(async function* ({ input, signal }) {
      const cluster = await ClusterRepository.findOneByOrFail({
        id: input.id,
      });

      const env = {
        ...process.env,
        TF_VAR_cluster_id: cluster.id.toString(),
        TF_VAR_api_key: cluster.apiKey,
        TF_VAR_controlplane_server_type: cluster.controlPlaneInstanceType,
      };

      for await (const lines of run("tofu", ["apply", "-auto-approve"], {
        signal,
        cwd: "./tofu/hcloud",
        env,
      })) {
        for (const line of lines) {
          yield `${line}`;
        }
      }
    }),
});
