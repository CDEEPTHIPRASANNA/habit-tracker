import { useEffect, useState } from "react";
import { loadHabits, saveHabits } from "../utils/habitStorage";

export default function HomeScreen() {
  const [habits, setHabits] = useState([]);
  const [newHabitName, setNewHabitName] = useState("");

  useEffect(() => {
    const saved = loadHabits();
    if (saved.length === 0) {
      const defaults = [
        { id: 1, name: "Study 1 hour", doneToday: false, streak: 0 },
        { id: 2, name: "Apply 3 jobs", doneToday: false, streak: 0 },
      ];
      setHabits(defaults);
      saveHabits(defaults);
    } else {
      setHabits(saved);
    }
  }, []);

  const toggleHabit = (id) => {
    const updated = habits.map((h) =>
      h.id === id
        ? {
            ...h,
            doneToday: !h.doneToday,
            streak: h.doneToday ? h.streak : h.streak + 1,
          }
        : h
    );
    setHabits(updated);
    saveHabits(updated);
  };

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: newHabitName.trim(),
      doneToday: false,
      streak: 0,
    };

    const updated = [...habits, newHabit];
    setHabits(updated);
    saveHabits(updated);
    setNewHabitName("");
  };

  const completedToday = habits.filter((h) => h.doneToday).length;
  const total = habits.length || 1;
  const percent = Math.round((completedToday / total) * 100);

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Habit Tracker</h1>
          <p className="text-xs text-slate-500 mt-1">
            Build good habits, one day at a time
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-600">
          RT
        </div>
      </header>

      <section className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Today&apos;s progress</p>
          <p className="text-lg font-semibold text-slate-900">
            {completedToday}/{total} habits
          </p>
          <p className="text-xs text-emerald-600 mt-1">
            {percent}% completed
          </p>
        </div>
        <div className="w-14 h-14 rounded-full border-4 border-emerald-500 flex items-center justify-center text-sm font-semibold text-emerald-600">
          {percent}%
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-sm font-medium text-slate-900 mb-2">
          Add new habit
        </h2>
        <form onSubmit={addHabit} className="flex gap-2">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Enter habit name"
            className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition"
          >
            Add
          </button>
        </form>
      </section>

      <section className="space-y-2">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="bg-white rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-sm font-medium text-slate-900">{habit.name}</p>
              <p className="text-[11px] text-slate-500 mt-1">
                {habit.streak} day streak
              </p>
            </div>
            <button
              onClick={() => toggleHabit(habit.id)}
              className={`w-8 h-8 rounded-full border flex items-center justify-center text-sm transition-all ${
                habit.doneToday
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "border-slate-300 text-slate-400"
              }`}
            >
              {habit.doneToday ? "" : ""}
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
