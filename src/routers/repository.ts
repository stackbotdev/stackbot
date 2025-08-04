import { publicProcedure, router } from "../trpc";
import { RepositoryRepository } from "../data-source";
import z from "zod";

export const repositoryRouter = router({
  index: publicProcedure.query(() => RepositoryRepository.find()),
  create: publicProcedure
    .input(
      z.object({
        address: z.string(),
        sshKey: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      await RepositoryRepository.save(RepositoryRepository.create(input));
    }),
});
