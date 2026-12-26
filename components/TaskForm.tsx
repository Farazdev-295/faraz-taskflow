"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { z } from "zod";
import { createTask } from "@/actions/taskActions";
import { TASK_PRIORITIES, taskSchema, type TaskInput } from "@/schemas/taskSchema";

type TaskFormValues = z.input<typeof taskSchema>;

export function TaskForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues, unknown, TaskInput>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
    },
  });

  const onSubmit = async (values: TaskInput) => {
    setServerError(null);
    setSavedNotice(false);

    const res = await createTask(values);
    if (!res.ok) {
      setServerError(res.error);
      return;
    }

    reset();
    setSavedNotice(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <div>
          <label
            htmlFor="title"
            className="mb-1.5 block text-xs font-medium text-zinc-400"
          >
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g., Review database indexes"
            {...register("title")}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-rose-400">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="priority"
            className="mb-1.5 block text-xs font-medium text-zinc-400"
          >
            Priority
          </label>
          <select
            id="priority"
            {...register("priority")}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-indigo-500 focus:outline-none"
          >
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-xs font-medium text-zinc-400"
        >
          Description{" "}
          <span className="font-normal text-zinc-600">(optional)</span>
        </label>
        <textarea
          id="description"
          rows={2}
          placeholder="Add context, links, or acceptance criteria..."
          {...register("description")}
          className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-rose-400">
            {errors.description.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-xs font-medium text-rose-400">
          {serverError}
        </p>
      )}
      {savedNotice && (
        <p className="text-xs font-medium text-emerald-400">
          Task created and saved.
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          {isSubmitting ? "Adding..." : "Add Task"}
        </button>
      </div>
    </form>
  );
}