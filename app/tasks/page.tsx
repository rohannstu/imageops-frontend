'use client';

import { DateSelector } from '@/components/tasks/DateSelector';

export default function TasksPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Task Board</h1>
        <DateSelector />
      </div>
    </div>
  );
}