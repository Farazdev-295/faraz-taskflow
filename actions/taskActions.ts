"use server";

import { revalidatePath } from "next/cache";
import { connection } from "next/server";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import {
  TASK_PRIORITIES,
  taskSchema,
  type TaskInput,
  type TaskPriority,
} from "@/schemas/taskSchema";

export interface TaskDTO {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskResult =
  | { ok: true }
  | { ok: false; error: string };

export async function createTask(input: TaskInput): Promise<CreateTaskResult> {
  const parsed = taskSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid task input",
    };
  }

  try {
    await connectDB();
    await Task.create({
      title: parsed.data.title,
      description: parsed.data.description ?? "",
      priority: parsed.data.priority,
      completed: false,
    });

    revalidatePath("/tasks");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to create task",
    };
  }
}

export async function getTasks(priority?: string): Promise<TaskDTO[]> {
  await connection();
  await connectDB();

  const filter: { priority?: TaskPriority } = {};
  if (priority && (TASK_PRIORITIES as readonly string[]).includes(priority)) {
    filter.priority = priority as TaskPriority;
  }

  const docs = await Task.find(filter).sort({ createdAt: -1 }).lean();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    description: doc.description ?? "",
    priority: doc.priority,
    completed: doc.completed,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  }));
}

export async function toggleTaskStatus(id: string): Promise<void> {
  if (!Types.ObjectId.isValid(id)) {
    return;
  }

  await connectDB();
  const task = await Task.findById(id);
  if (!task) {
    return;
  }

  task.completed = !task.completed;
  await task.save();
  revalidatePath("/tasks");
}

export async function deleteTask(id: string): Promise<void> {
  if (!Types.ObjectId.isValid(id)) {
    return;
  }

  await connectDB();
  await Task.findByIdAndDelete(id);
  revalidatePath("/tasks");
}