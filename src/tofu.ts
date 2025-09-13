import { runAndGetOutput } from "./renderer/run";
import { Cluster } from "./configSchema";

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

export async function getValues(cluster: Cluster) {
  const output = await runAndGetOutput("tofu", ["output", "-json"], {
    cwd: "./tofu/hcloud",
    env: getEnv(cluster),
  });

  return JSON.parse(output.join("\n"));
}
