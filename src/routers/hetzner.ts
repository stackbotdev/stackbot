import { publicProcedure, router } from "../trpc";
import hetzner from "@api/hetzner";
import z from "zod";

export const hetznerRouter = router({
  instanceTypes: publicProcedure
    .input(z.object({ apiToken: z.string() }))
    .query(({ input }) => hetzner.auth(input.apiToken).list_server_types()),
});
