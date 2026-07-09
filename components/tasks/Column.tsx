'use client';

import { Task } from '@/store/taskStore';
import { TaskCard } from './TaskCard';

interface ColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

const statusStyles = {
  todo: 'border-t-slate-400',
  in_progress: 'border-t-blue-400',
  done: 'border-t-emerald-400',
};

export function Column({ title, status, tasks, onTaskClick }: ColumnProps) {
  return (
    <div className={`flex-1 rounded-xl border-t-4 bg-slate-50 p-3 ${statusStyles[status]}`}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700">{title}</h2>
        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
          {tasks.length}
        </span>
      </div>

      <div className="space-y-2 min-h-[100px]">
        {tasks.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-400">No tasks here</p>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onClick={onTaskClick} />
          ))
        )}
      </div>
    </div>
  );
}