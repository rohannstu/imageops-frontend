import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { useTaskStore, Task } from '@/store/taskStore';

export function useTasks() {
  const selectedDate = useTaskStore((state) => state.selectedDate);
  const tasks = useTaskStore((state) => state.tasks);
  const setTasks = useTaskStore((state) => state.setTasks);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCancelled = false;

    async function fetchTasks() {
      setIsLoading(true);
      setError('');

      try {
        const response = await apiFetch(`/tasks/?date=${selectedDate}`);
        if (!response.ok) {
          throw new Error('Failed to load tasks');
        }
        const data: Task[] = await response.json();
        if (!isCancelled) {
          setTasks(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError('Could not load tasks for this date. Please try again.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchTasks();

    return () => {
      isCancelled = true;
    };
  }, [selectedDate, setTasks]);

  return { tasks, isLoading, error };
}