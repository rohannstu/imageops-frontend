'use client';

import { useTaskStore } from '@/store/taskStore';

export function DateSelector() {
  const selectedDate = useTaskStore((state) => state.selectedDate);
  const setSelectedDate = useTaskStore((state) => state.setSelectedDate);

  function goToPreviousDay() {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() - 1);
    setSelectedDate(current.toISOString().split('T')[0]);
  }

  function goToNextDay() {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + 1);
    setSelectedDate(current.toISOString().split('T')[0]);
  }

  function goToToday() {
    setSelectedDate(new Date().toISOString().split('T')[0]);
  }

  const displayDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-sm">
      <button
        onClick={goToPreviousDay}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        aria-label="Previous day"
      >
        ←
      </button>

      <div className="flex flex-col items-center gap-1">
        <span className="text-lg font-semibold text-slate-900">{displayDate}</span>
        <button
          onClick={goToToday}
          className="text-xs font-medium text-slate-500 hover:text-slate-900"
        >
          Jump to today
        </button>
      </div>

      <button
        onClick={goToNextDay}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        aria-label="Next day"
      >
        →
      </button>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:border-slate-500 focus:outline-none"
      />
    </div>
  );
}