import z from "zod";
import { taskQueue, TaskState } from "../task_queue";
import { publicProcedure, router } from "../trpc";
import EventEmitter, { on } from "events";
import { Observable } from "rxjs";

export const taskRouter = router({
  logs: publicProcedure
    .input(z.object({ taskId: z.string().optional() }))
    .subscription(async function* ({ input, signal }) {
      for await (const line of taskQueue.getProgress(signal!, input.taskId)) {
        yield line;
      }
    }),

  interrupt: publicProcedure.mutation(async () => {
    taskQueue.interrupt();
  }),

  status: publicProcedure
    .input(z.object({ taskId: z.string() }))
    .subscription(async function* ({
      input,
      signal,
    }): AsyncGenerator<TaskState> {
      const task = taskQueue.getTaskStateStream(input.taskId);

      for await (const state of obserableToAsyncGenerator(task, signal!)) {
        yield state;
      }
    }),
});

async function* obserableToAsyncGenerator<T>(
  observable: Observable<T>,
  signal: AbortSignal
): AsyncGenerator<T> {
  const ee = new EventEmitter();

  process.nextTick(() => {
    const subscription = observable.subscribe((data) => {
      ee.emit("data", data);
    });

    signal.addEventListener("abort", () => {
      subscription.unsubscribe();
    });
  });

  for await (const items of on(ee, "data", { signal })) {
    for (const item of items) {
      yield item;
    }
  }
}
