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

  const deleteHabit = (id) => {
    const updated = habits.filter((h) => h.id !== id);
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

      {habits.length > 0 && (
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
      )}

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

      {habits.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl p-8 text-center">
          <p className="text-sm text-slate-500">No habits yet</p>
          <p className="text-xs text-slate-400 mt-1">Add your first habit to get started!</p>
        </div>
      ) : (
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

              <div className="flex items-center gap-2">
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="px-3 py-2 text-xs text-red-500 hover:text-red-700 transition font-medium"
                  type="button"
                >
                  Delete
                </button>
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition ${
                    habit.doneToday
                      ? "bg-emerald-500 text-white hover:bg-emerald-600"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                  type="button"
                >
                  {habit.doneToday ? "Done" : "Pending"}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
