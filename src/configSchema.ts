import z from "zod";

export const instanceSchema = z.object({
  type: z.string(),
  datacenter: z.string(),
});

export const controlPlaneInstanceSchema = instanceSchema.extend({
  id: z.string(),
});

export const instanceGroupSchema = instanceSchema.extend({
  id: z.string(),
  count: z.number(),
  min: z.number().optional(),
  max: z.number().optional(),
});

export const clusterSchema = z.object({
  id: z.string(),
  provider: z.literal("hetzner"),
  apiKey: z.string(),
  scalingType: z.enum(["static", "auto-scaling"]),
  region: z.enum(["eu-central", "eu-west"]),
  controlPlaneInstances: z.array(controlPlaneInstanceSchema),
  workerInstanceGroups: z.array(instanceGroupSchema),
});

export const clusterSchemaInput = clusterSchema.extend({
  id: z.string().optional(),
});

export type ClusterInput = z.infer<typeof clusterSchemaInput>;

export type Cluster = z.infer<typeof clusterSchema>;

export const configSchema = z.object({
  clusters: z.array(clusterSchema),
});

export type Config = z.infer<typeof configSchema>;
