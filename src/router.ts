import { chartsRouter } from "./routers/charts";
import { clusterRouter } from "./routers/cluster";
import { hetznerRouter } from "./routers/hetzner";
import { taskRouter } from "./routers/task";
import { router } from "./trpc";

export const appRouter = router({
  cluster: clusterRouter,
  hetzner: hetznerRouter,
  task: taskRouter,
  charts: chartsRouter,
});

// Export type router type signature,
// NOT the router itself.
export type AppRouter = typeof appRouter;
