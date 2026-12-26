"use client";

import { useTransition } from "react";
import { Check, Loader2, Trash2 } from "lucide-react";
import {
  deleteTask,
  toggleTaskStatus,
  type TaskDTO,
} from "@/actions/taskActions";
import type { TaskPriority } from "@/schemas/taskSchema";

const PRIORITY_BADGE_STYLES: Record<TaskPriority, string> = {
  Low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  High: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

interface TaskItemProps {
  task: TaskDTO;
}

export function TaskItem({ task }: TaskItemProps) {
  const [isToggling, startToggle] = useTransition();
  const [isDeleting, startDelete] = useTransition();
  const isBusy = isToggling || isDeleting;

  const handleToggle = () => {
    startToggle(async () => {
      await toggleTaskStatus(task.id);
    });
  };

  const handleDelete = () => {
    startDelete(async () => {
      await deleteTask(task.id);
    });
  };

  return (
    <li
      className={`group flex items-start justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/70 p-4 transition-all hover:border-zinc-700 ${
        isDeleting ? "opacity-50" : ""
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3.5">
        <button
          type="button"
          onClick={handleToggle}
          disabled={isBusy}
          aria-label={
            task.completed ? "Mark task as incomplete" : "Mark task as complete"
          }
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/60 disabled:cursor-not-allowed ${
            task.completed
              ? "border-indigo-500 bg-indigo-500 text-white"
              : "border-zinc-600 bg-zinc-950/60 text-transparent hover:border-indigo-400"
          }`}
        >
          {isToggling ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-zinc-300" />
          ) : (
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              className={`text-sm font-medium leading-snug transition-colors ${
                task.completed
                  ? "text-zinc-500 line-through"
                  : "text-zinc-100"
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize ${
                PRIORITY_BADGE_STYLES[task.priority]
              }`}
            >
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p
              className={`mt-1.5 text-sm leading-relaxed ${
                task.completed ? "text-zinc-600" : "text-zinc-400"
              }`}
            >
              {task.description}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isBusy}
        aria-label={`Delete task ${task.title}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin text-rose-400" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )}
      </button>
    </li>
  );
}
