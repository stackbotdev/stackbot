import { clusterRouter } from "./routers/cluster";
import { hetznerRouter } from "./routers/hetzner";
import { repositoryRouter } from "./routers/repository";
import { router } from "./trpc";

export const appRouter = router({
  cluster: clusterRouter,
  hetzner: hetznerRouter,
  repository: repositoryRouter,
});

// Export type router type signature,
// NOT the router itself.
export type AppRouter = typeof appRouter;
