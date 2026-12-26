import Link from "next/link";
import { ArrowRight, CheckSquare, ShieldCheck, Zap, Database } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-4 py-16 sm:px-6">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          <CheckSquare className="h-3.5 w-3.5" />
          Faraz Taskflow
        </div>

        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
          Fast, type-safe task management built for focus.
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
          Organize daily priorities, filter by urgency, and keep every task synced
          in real time with Next.js Server Actions, Zod validation, and MongoDB.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/tasks"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
          >
            Open Task Manager
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
            <ShieldCheck className="mb-3 h-5 w-5 text-emerald-400" />
            <h2 className="text-sm font-semibold text-zinc-100">
              Double Validation
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Shared Zod schemas validate inputs on both the client form and
              server actions.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
            <Zap className="mb-3 h-5 w-5 text-indigo-400" />
            <h2 className="text-sm font-semibold text-zinc-100">
              Instant Streaming
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Server-rendered task lists stream smoothly with React Suspense and
              priority filters.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
            <Database className="mb-3 h-5 w-5 text-sky-400" />
            <h2 className="text-sm font-semibold text-zinc-100">
              MongoDB Persistence
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              Cached Mongoose connections keep creates, toggles, and deletes
              reliable at scale.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}