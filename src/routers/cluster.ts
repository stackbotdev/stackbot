import { EventEmitter, on } from "events";
import z from "zod";
import { readConfig, updateConfig } from "../config";
import { Cluster, clusterSchema, clusterSchemaInput } from "../configSchema";
import run, { runAndGetOutput } from "../renderer/run";
import { TaskError, taskQueue } from "../task_queue";
import { publicProcedure, router } from "../trpc";
import ulid from "../ulid";

interface JobEventMap {
  state: [
    | { state: "pending" }
    | { state: "running" }
    | { state: "success"; output: string[] }
    | { state: "error"; message: string; output: string[] }
  ];
}

function getEnv(cluster: Cluster) {
  return {
    ...process.env,
    TF_VAR_cluster_id: cluster.id,
    TF_VAR_api_key: cluster.apiKey,
    TF_VAR_region: cluster.region,
    TF_VAR_controlplane_instances: JSON.stringify(
      Object.fromEntries(
        cluster.controlPlaneInstances.map((instance) => [instance.id, instance])
      )
    ),
    TF_VAR_worker_instance_groups: JSON.stringify(
      Object.fromEntries(
        cluster.workerInstanceGroups.map((group) => [group.id, group])
      )
    ),
  };
}

export const clusterRouter = router({
  default: publicProcedure.query(async () =>
    (await readConfig()).clusters.shift()
  ),

  create: publicProcedure
    .input(clusterSchemaInput)
    .mutation(async ({ input }) => {
      await updateConfig((config) => {
        config.clusters.push({ id: ulid(6), ...input });

        return config;
      });
    }),

  update: publicProcedure.input(clusterSchema).mutation(async ({ input }) => {
    await updateConfig((config) => {
      const cluster = config.clusters.find(
        (cluster) => cluster.id === input.id
      );

      if (!cluster) {
        throw new Error("Cluster not found");
      }

      config.clusters = [input];

      return config;
    });
  }),

  kubeconfig: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const cluster = (await readConfig()).clusters.find(
        (cluster) => cluster.id === input.id
      );

      if (!cluster) {
        throw new Error("Cluster not found");
      }

      const output = await runAndGetOutput("tofu", ["output", "-json"], {
        cwd: "./tofu/hcloud",
        env: getEnv(cluster),
      });

      const data = JSON.parse(output.join("\n"));

      return data["kubeconfig"]["value"] as string;
    }),

  sync: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input }) => {
      const cluster = (await readConfig()).clusters.find(
        (cluster) => cluster.id === input.id
      );

      if (!cluster) {
        throw new Error("Cluster not found");
      }

      taskQueue
        .add((signal) => {
          return run("tofu", ["apply", "-auto-approve"], {
            cwd: "./tofu/hcloud",
            env: getEnv(cluster),
            signal,
          });
        }, `sync-${input.id}`)
        .catch(console.error);
    }),

  // sync: publicProcedure
  //   .input(
  //     z.object({
  //       id: z.string(),
  //       taskId: z.string(),
  //     })
  //   )
  //   .subscription(async function* ({ input, signal }) {
  //     const ee = new EventEmitter<JobEventMap>();

  //     const cluster = (await readConfig()).clusters.find(
  //       (cluster) => cluster.id === input.id
  //     );

  //     if (!cluster) {
  //       throw new Error("Cluster not found");
  //     }

  //     process.nextTick(() => {
  //       ee.emit("state", { state: "pending" });
  //       taskQueue
  //         .add(() => {
  //           ee.emit("state", { state: "running" });

  //           return run("tofu", ["apply", "-auto-approve"], {
  //             cwd: "./tofu/hcloud",
  //             env: getEnv(cluster),
  //           });
  //         }, input.taskId)
  //         .then(async (output) => {
  //           ee.emit("state", { state: "success", output });
  //         })
  //         .catch((error: TaskError) => {
  //           ee.emit("state", {
  //             state: "error",
  //             message: error.message,
  //             output: error.output,
  //           });
  //         });
  //     });

  //     for await (const items of on(ee, "state") as AsyncIterable<
  //       JobEventMap["state"]
  //     >) {
  //       for (const event of items) {
  //         yield event;
  //       }
  //     }
  //   }),
});
