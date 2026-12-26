import { Suspense } from "react";
import Link from "next/link";
import { CheckSquare, ListFilter } from "lucide-react";
import { getTasks, type TaskDTO } from "@/actions/taskActions";
import { TaskItem } from "@/components/TaskItem";
import { TaskForm } from "@/components/TaskForm";
import { TASK_PRIORITIES, type TaskPriority } from "@/schemas/taskSchema";

const FILTER_OPTIONS: ReadonlyArray<{
  label: string;
  value?: TaskPriority;
  href: string;
}> = [
  { label: "All", href: "/tasks" },
  { label: "Low", value: "low", href: "/tasks?priority=low" },
  { label: "Medium", value: "medium", href: "/tasks?priority=medium" },
  { label: "High", value: "high", href: "/tasks?priority=high" },
];

function parsePriority(
  raw: string | string[] | undefined
): TaskPriority | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value && (TASK_PRIORITIES as readonly string[]).includes(value)) {
    return value as TaskPriority;
  }
  return undefined;
}

async function TaskListSection({
  searchParams,
}: {
  searchParams: PageProps<"/tasks">["searchParams"];
}) {
  const resolvedParams = await searchParams;
  const activePriority = parsePriority(resolvedParams.priority);
  const tasks: TaskDTO[] = await getTasks(activePriority);

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section aria-label="Task list" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <ListFilter className="h-4 w-4 text-zinc-500" />
          <span>Filter by priority:</span>
        </div>

        <nav aria-label="Priority filters" className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => {
            const isActive = option.value === activePriority;
            return (
              <Link
                key={option.label}
                href={option.href}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-indigo-500/60 bg-indigo-500/15 text-indigo-300"
                    : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {option.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          Showing {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          {activePriority ? ` (${activePriority} priority)` : ""}
        </span>
        <span>
          {completedCount} of {tasks.length} completed
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center">
          <p className="text-sm font-medium text-zinc-300">No tasks found</p>
          <p className="mt-1 text-xs text-zinc-500">
            {activePriority
              ? `No ${activePriority}-priority tasks yet. Create one above or switch filters.`
              : "Create your first task using the form above."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}

function TaskListSkeleton() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-5 w-32 animate-pulse rounded bg-zinc-800" />
        <div className="flex gap-2">
          <div className="h-7 w-12 animate-pulse rounded-lg bg-zinc-800" />
          <div className="h-7 w-14 animate-pulse rounded-lg bg-zinc-800" />
          <div className="h-7 w-16 animate-pulse rounded-lg bg-zinc-800" />
          <div className="h-7 w-14 animate-pulse rounded-lg bg-zinc-800" />
        </div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-20 animate-pulse rounded-xl border border-zinc-800/70 bg-zinc-900/50"
          />
        ))}
      </div>
    </div>
  );
}

export default function TasksPage({ searchParams }: PageProps<"/tasks">) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-8 flex items-center gap-3 border-b border-zinc-800/80 pb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-50">Faraz Taskflow
            </h1>
            <p className="text-sm text-zinc-400">
              Stay organized with fast, server-rendered task management.
            </p>
          </div>
        </header>

        <section
          aria-label="Create a new task"
          className="mb-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-lg shadow-black/20"
        >
          <h2 className="mb-4 text-sm font-medium text-zinc-200">
            Add New Task
          </h2>
          <TaskForm />
        </section>

        <Suspense fallback={<TaskListSkeleton />}>
          <TaskListSection searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}