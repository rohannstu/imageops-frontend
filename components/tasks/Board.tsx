'use client';

import { Task } from '@/store/taskStore';
import { Column } from './Column';

interface BoardProps {
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

export function Board({ tasks, onTaskClick }: BoardProps) {
  const todoTasks = tasks.filter((t) => t.status === 'todo');
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  return (
    <div className="flex gap-4">
      <Column title="To Do" status="todo" tasks={todoTasks} onTaskClick={onTaskClick} />
      <Column title="In Progress" status="in_progress" tasks={inProgressTasks} onTaskClick={onTaskClick} />
      <Column title="Done" status="done" tasks={doneTasks} onTaskClick={onTaskClick} />
    </div>
  );
}