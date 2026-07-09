'use client';

import { DateSelector } from '@/components/tasks/DateSelector';
import { Board } from '@/components/tasks/Board';
import { useTasks } from '@/hooks/useTasks';

export default function TasksPage() {
  const { tasks, isLoading, error } = useTasks();

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Task Board</h1>
        <DateSelector />

        {isLoading && <p className="text-slate-500">Loading tasks...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!isLoading && !error && <Board tasks={tasks} />}
      </div>
    </div>
  );
}