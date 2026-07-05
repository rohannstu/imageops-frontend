import { create } from 'zustand';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  due_date: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

interface TaskStore {
  selectedDate: string;
  tasks: Task[];
  setSelectedDate: (date: string) => void;
  setTasks: (tasks: Task[]) => void;
  updateTaskStatus: (taskId: number, newStatus: Task['status']) => void;
}

function getTodayDateString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export const useTaskStore = create<TaskStore>((set) => ({
  selectedDate: getTodayDateString(),
  tasks: [],

  setSelectedDate: (date) => set({ selectedDate: date }),

  setTasks: (tasks) => set({ tasks }),

  updateTaskStatus: (taskId, newStatus) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ),
    })),
}));