import { useEffect, useState } from "react"
import { loadHabits, saveHabits } from "../utils/habitStorage"

const iconOptions = ["", "", "", "", "", "", "", "", "", ""]
const colorOptions = [
  { name: "blue", bg: "bg-blue-100", border: "border-blue-300", text: "text-blue-600", button: "bg-blue-500 hover:bg-blue-600" },
  { name: "orange", bg: "bg-orange-100", border: "border-orange-300", text: "text-orange-600", button: "bg-orange-500 hover:bg-orange-600" },
  { name: "purple", bg: "bg-purple-100", border: "border-purple-300", text: "text-purple-600", button: "bg-purple-500 hover:bg-purple-600" },
  { name: "pink", bg: "bg-pink-100", border: "border-pink-300", text: "text-pink-600", button: "bg-pink-500 hover:bg-pink-600" },
  { name: "emerald", bg: "bg-emerald-100", border: "border-emerald-300", text: "text-emerald-600", button: "bg-emerald-500 hover:bg-emerald-600" },
  { name: "indigo", bg: "bg-indigo-100", border: "border-indigo-300", text: "text-indigo-600", button: "bg-indigo-500 hover:bg-indigo-600" },
]

export default function HomeScreen() {
  const [habits, setHabits] = useState([])
  const [newHabitName, setNewHabitName] = useState("")
  const [newHabitIcon, setNewHabitIcon] = useState(iconOptions[0])
  const [newHabitColor, setNewHabitColor] = useState(colorOptions[4])
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const saved = loadHabits()
    if (saved.length === 0) {
      const defaults = [
        { id: 1, name: "Study 1 hour", icon: "", color: "blue", doneToday: false, streak: 0 },
        { id: 2, name: "Apply 3 jobs", icon: "", color: "orange", doneToday: false, streak: 0 },
        { id: 3, name: "Morning Run", icon: "", color: "purple", doneToday: false, streak: 0 },
      ]
      setHabits(defaults)
      saveHabits(defaults)
    } else {
      setHabits(saved)
    }
  }, [])

  const toggleHabit = (id) => {
    const updated = habits.map((h) =>
      h.id === id
        ? { ...h, doneToday: !h.doneToday, streak: h.doneToday ? h.streak : h.streak + 1 }
        : h
    )
    setHabits(updated)
    saveHabits(updated)
  }

  const deleteHabit = (id) => {
    const updated = habits.filter((h) => h.id !== id)
    setHabits(updated)
    saveHabits(updated)
  }

  const addHabit = (e) => {
    e.preventDefault()
    if (!newHabitName.trim()) return

    const newHabit = {
      id: Date.now(),
      name: newHabitName.trim(),
      icon: newHabitIcon,
      color: newHabitColor.name,
      doneToday: false,
      streak: 0,
    }

    const updated = [...habits, newHabit]
    setHabits(updated)
    saveHabits(updated)
    setNewHabitName("")
    setNewHabitIcon(iconOptions[0])
    setNewHabitColor(colorOptions[4])
    setShowForm(false)
  }

  const getDaysOfWeek = () => {
    const days = []
    const today = new Date()
    for (let i = 0; i < 5; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - 2 + i)
      days.push(date)
    }
    return days
  }

  const getColorConfig = (colorName) => {
    return colorOptions.find((c) => c.name === colorName) || colorOptions[4]
  }

  const completedToday = habits.filter((h) => h.doneToday).length
  const total = habits.length || 1
  const percent = Math.round((completedToday / total) * 100)

  const upcomingHabits = habits.filter((h) => !h.doneToday)
  const completedHabits = habits.filter((h) => h.doneToday)

  const daysOfWeek = getDaysOfWeek()
  const today = new Date()
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pb-8">
      <div className="max-w-xl mx-auto p-4 space-y-4">
        {/* Header */}
        <header className="flex items-center justify-between pt-2">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Good Afternoon</h1>
            <p className="text-xs text-slate-500 mt-1">
              {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-sm font-bold text-white shadow-md">
            RT
          </div>
        </header>

        {/* Calendar */}
        <div className="flex gap-1 bg-white p-3 rounded-2xl shadow-sm overflow-x-auto">
          {daysOfWeek.map((date, idx) => {
            const isToday = date.toDateString() === today.toDateString()
            return (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center min-w-12 h-16 rounded-xl transition cursor-pointer ${
                  isToday
                    ? "bg-emerald-500 text-white shadow-md"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <p className="text-xs font-semibold">{dayNames[date.getDay()]}</p>
                <p className="text-lg font-bold mt-1">{date.getDate()}</p>
              </div>
            )
          })}
        </div>

        {/* Progress */}
        {habits.length > 0 && (
          <section className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-4 shadow-sm border border-slate-100">
            <p className="text-xs text-slate-500 font-semibold mb-3">TODAY'S PROGRESS</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {completedToday}/{total}
                </p>
                <p className="text-xs text-emerald-600 font-semibold mt-1">{percent}% completed</p>
              </div>
              <div className="relative w-20 h-20">
                <svg className="transform -rotate-90 w-20 h-20">
                  <circle cx="40" cy="40" r="32" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                  <circle
                    cx="40"
                    cy="40"
                    r="32"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray={`${(percent / 100) * 201} 201`}
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-slate-900">{percent}%</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Upcoming Habits */}
        {upcomingHabits.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-600 px-1">Upcoming Habits</h2>
            {upcomingHabits.map((habit) => {
              const colorConfig = getColorConfig(habit.color)
              return (
                <div
                  key={habit.id}
                  className={`${colorConfig.bg} border ${colorConfig.border} rounded-2xl px-4 py-3 shadow-sm transition hover:shadow-md`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{habit.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{habit.name}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{habit.streak} day streak</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => deleteHabit(habit.id)}
                        className={`px-2 py-1 text-xs text-slate-600 hover:text-slate-900 transition font-medium rounded`}
                        type="button"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => toggleHabit(habit.id)}
                        className={`px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition ${colorConfig.button}`}
                        type="button"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </section>
        )}

        {/* Completed Habits */}
        {completedHabits.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-600 px-1">Completed</h2>
            {completedHabits.map((habit) => {
              const colorConfig = getColorConfig(habit.color)
              return (
                <div
                  key={habit.id}
                  className="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm opacity-75"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl opacity-60">{habit.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-500 line-through">{habit.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{habit.streak} day streak</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => deleteHabit(habit.id)}
                        className="px-2 py-1 text-xs text-slate-400 hover:text-slate-600 transition font-medium rounded"
                        type="button"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => toggleHabit(habit.id)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-200 rounded-lg hover:bg-slate-300 transition"
                        type="button"
                      >
                        Undo
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </section>
        )}

        {/* Add Habit - Compact */}
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-emerald-500 text-white font-semibold py-3 rounded-2xl hover:bg-emerald-600 transition shadow-md"
          >
            + Add Habit
          </button>
        ) : (
          <section className="bg-white rounded-2xl p-4 shadow-md border-2 border-emerald-200">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Create New Habit</h2>

            <div className="space-y-3">
              {/* Icon Picker */}
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-2">Choose Icon</label>
                <div className="grid grid-cols-5 gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewHabitIcon(icon)}
                      className={`p-2 text-xl rounded-lg transition ${
                        newHabitIcon === icon
                          ? "bg-emerald-500 scale-110"
                          : "bg-slate-100 hover:bg-slate-200"
                      }`}
                      type="button"
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-2">Choose Color</label>
                <div className="grid grid-cols-6 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setNewHabitColor(color)}
                      className={`h-8 rounded-lg border-2 transition ${
                        newHabitColor.name === color.name
                          ? `${color.bg} border-slate-900 scale-110`
                          : `${color.bg} border-transparent hover:border-slate-400`
                      }`}
                      type="button"
                    />
                  ))}
                </div>
              </div>

              {/* Name Input */}
              <div>
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="Habit name..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-3 py-2 text-sm font-medium bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition"
                  type="button"
                >
                  Cancel
                </button>
                <button
                  onClick={addHabit}
                  className="flex-1 px-3 py-2 text-sm font-semibold bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
                  type="button"
                >
                  Create
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {habits.length === 0 && (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-slate-100 mt-8">
            <p className="text-3xl mb-3"></p>
            <p className="text-sm font-semibold text-slate-900">No habits yet</p>
            <p className="text-xs text-slate-500 mt-1">Start building good habits today!</p>
          </div>
        )}
      </div>
    </div>
  )
}
