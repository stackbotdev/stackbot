import { QueryClient } from "@tanstack/react-query";
import {
  createTRPCProxyClient,
  httpBatchStreamLink,
  httpSubscriptionLink,
  splitLink,
} from "@trpc/client";
import { createTRPCOptionsProxy } from "@trpc/tanstack-react-query";
import { EventSourcePolyfill } from "event-source-polyfill";
import SuperJSON from "superjson";
import { AppRouter } from "../router";

export const queryClient = new QueryClient();

export const trpcClient = createTRPCProxyClient<AppRouter>({
  links: [
    splitLink({
      condition: (op) => op.type === "subscription",
      true: httpSubscriptionLink({
        url: "http://localhost:1234",
        transformer: SuperJSON,
      }),
      false: httpBatchStreamLink({
        url: "http://localhost:1234",
        transformer: SuperJSON,
      }),
    }),
  ],
});

export const trpc = createTRPCOptionsProxy<AppRouter>({
  client: trpcClient,
  queryClient,
});
