import { EventEmitter, on } from "events";
import Stream from "stream";
import exitHook from "exit-hook";
import { filter, Observable, ReplaySubject } from "rxjs";

type Task = (signal: AbortSignal) => Stream;

export class TaskError extends Error {
  constructor(message: string, public output: string[]) {
    super(message);
  }
}

export interface TaskQueueOptions {
  concurrency?: number;
}

export interface TaskResult {
  success: boolean;
  data?: string[];
  error?: Error;
  attempt: number;
}

export interface TaskState {
  id: string;
  state: "pending" | "running" | "success" | "error";
  output: string[];
}

export interface TaskQueueItem {
  id: string;
  generator: Task;
  resolve: (value: string[]) => void;
  reject: (error: Error) => void;
  abort: AbortController;
}

export class TaskQueue {
  private queue: Array<TaskQueueItem> = [];
  private running: Array<TaskQueueItem> = [];
  private options: Required<TaskQueueOptions>;
  private state = new ReplaySubject<TaskState>();
  private progress: EventEmitter<{
    progress: [[string, string]];
    state: [TaskState];
  }> = new EventEmitter();

  constructor(options: TaskQueueOptions = {}) {
    this.options = {
      concurrency: options.concurrency || 1,
    };

    exitHook(() => {
      this.queue.forEach((task) => {
        task.abort.abort();
      });
    });
  }

  /**
   * Add a generator function to the task queue
   */
  async add(generator: Task, id?: string): Promise<string[]> {
    const abort = new AbortController();
    const taskId = id || this.generateId();

    this.state.next({
      id: taskId,
      state: "pending",
      output: [],
    });

    return new Promise<string[]>((resolve, reject) => {
      this.queue.push({
        id: taskId,
        generator,
        resolve,
        reject,
        abort,
      });

      this.processQueue();
    });
  }

  /**
   * Process the queue with concurrency control
   */
  private async processQueue(): Promise<void> {
    if (
      this.running.length >= this.options.concurrency ||
      this.queue.length === 0
    ) {
      return;
    }

    const task = this.queue.shift();
    if (!task) return;

    this.running.push(task);

    try {
      const result = await this.executeTask(task);
      task.resolve(result);
    } catch (error) {
      task.reject(error as Error);
    } finally {
      this.running = this.running.filter((t) => t.id !== task.id);
      this.processQueue();
    }
  }

  /**
   * Execute a single task with its generator function
   */
  private executeTask(task: TaskQueueItem): Promise<string[]> {
    const result: string[] = [];
    const stream = task.generator(task.abort.signal);

    this.state.next({
      id: task.id,
      state: "running",
      output: [],
    });

    return new Promise((resolve, reject) => {
      stream.on("data", (line) => {
        result.push(line.toString());
        this.progress.emit("progress", [task.id, line.toString()]);
      });

      stream.on("end", () => {
        this.state.next({
          id: task.id,
          state: "success",
          output: result,
        });

        resolve(result);
      });

      stream.on("error", (error) => {
        this.state.next({
          id: task.id,
          state: "error",
          output: result,
        });

        reject(new TaskError(error.message, result));
      });
    });
  }

  async *getProgress(signal: AbortSignal, taskId?: string) {
    for await (const items of on(this.progress, "progress", { signal })) {
      for (const item of items) {
        if (taskId && item[0] === taskId) {
          yield item[1];
        } else if (!taskId) {
          yield item[1];
        }
      }
    }
  }

  /**
   * Get the number of pending tasks
   */
  getPendingCount(): number {
    return this.queue.length;
  }

  /**
   * Get the number of running tasks
   */
  getRunningCount(): number {
    return this.running.length;
  }

  /**
   * Get all pending task IDs
   */
  getPendingTaskIds(): string[] {
    return this.queue.map((task) => task.id);
  }

  /**
   * Clear all pending tasks
   */
  clear(): void {
    this.queue = [];
  }

  /**
   * Check if the queue is idle (no running or pending tasks)
   */
  isIdle(): boolean {
    return this.running.length === 0 && this.queue.length === 0;
  }

  /**
   * Wait for all tasks to complete
   */
  async waitForCompletion(): Promise<void> {
    while (!this.isIdle()) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  /**
   * Generate a unique task ID
   */
  private generateId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  getTask(id: string): TaskQueueItem | undefined {
    return (
      this.queue.find((task) => task.id === id) ||
      this.running.find((task) => task.id === id)
    );
  }

  interrupt(): void {
    const task = this.running?.[0];

    if (task) {
      task.abort.abort();
    }
  }

  getTaskStateStream(id: string): Observable<TaskState> {
    return this.state.pipe(filter((state) => state.id === id));
  }
}

export const taskQueue = new TaskQueue();
