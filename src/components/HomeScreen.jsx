import { useEffect, useState } from "react"
import { loadHabits, saveHabits } from "../utils/habitStorage"

const iconOptions = ["", "", "", "", "", "", "", "", "", ""]
const colorOptions = [
  { name: "blue", label: "Blue", bg: "bg-blue-50", badge: "bg-blue-500", border: "border-blue-200", text: "text-blue-900", light: "bg-blue-100" },
  { name: "orange", label: "Orange", bg: "bg-orange-50", badge: "bg-orange-500", border: "border-orange-200", text: "text-orange-900", light: "bg-orange-100" },
  { name: "purple", label: "Purple", bg: "bg-purple-50", badge: "bg-purple-500", border: "border-purple-200", text: "text-purple-900", light: "bg-purple-100" },
  { name: "pink", label: "Pink", bg: "bg-pink-50", badge: "bg-pink-500", border: "border-pink-200", text: "text-pink-900", light: "bg-pink-100" },
  { name: "emerald", label: "Green", bg: "bg-emerald-50", badge: "bg-emerald-500", border: "border-emerald-200", text: "text-emerald-900", light: "bg-emerald-100" },
  { name: "indigo", label: "Indigo", bg: "bg-indigo-50", badge: "bg-indigo-500", border: "border-indigo-200", text: "text-indigo-900", light: "bg-indigo-100" },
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
        { id: 1, name: "Jogging", icon: "", color: "blue", doneToday: false, streak: 0 },
        { id: 2, name: "Emails", icon: "", color: "orange", doneToday: true, streak: 5 },
        { id: 3, name: "8 Hour Sleep", icon: "", color: "purple", doneToday: false, streak: 0 },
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

  const getColorConfig = (colorName) => {
    return colorOptions.find((c) => c.name === colorName) || colorOptions[4]
  }

  const completedToday = habits.filter((h) => h.doneToday).length
  const total = habits.length || 1
  const percent = Math.round((completedToday / total) * 100)

  const upcomingHabits = habits.filter((h) => !h.doneToday)
  const completedHabits = habits.filter((h) => h.doneToday)

  const getDaysOfWeek = () => {
    const today = new Date()
    const days = []
    for (let i = 0; i < 5; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - 2 + i)
      days.push(date)
    }
    return days
  }

  const daysOfWeek = getDaysOfWeek()
  const today = new Date()
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Header */}
        <header className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Good Afternoon</h1>
              <p className="text-sm text-gray-500 mt-1">
                {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
              </p>
            </div>
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-sm font-bold text-white shadow-lg">
              RT
            </div>
          </div>
        </header>

        {/* Calendar - Days Row */}
        <div className="flex gap-2 bg-white p-3 rounded-xl shadow-sm">
          {daysOfWeek.map((date, idx) => {
            const isToday = date.toDateString() === today.toDateString()
            return (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center w-14 h-16 rounded-lg font-semibold transition cursor-pointer ${
                  isToday
                    ? "bg-emerald-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <p className="text-xs">{dayNames[date.getDay()]}</p>
                <p className="text-lg">{date.getDate()}</p>
              </div>
            )
          })}
        </div>

        {/* Progress Card */}
        {habits.length > 0 && (
          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-4">Today's Progress</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-4xl font-bold text-gray-900">{completedToday}</p>
                <p className="text-sm text-gray-500 mt-1">of {total} habits</p>
                <p className="text-sm font-semibold text-emerald-600 mt-2">{percent}% completed</p>
              </div>
              {/* Circular Progress */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="transform -rotate-90 w-24 h-24 absolute">
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="4"
                    strokeDasharray={`${(percent / 100) * 251.2} 251.2`}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="text-center z-10">
                  <p className="text-2xl font-bold text-gray-900">{percent}%</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Upcoming Habits */}
        {upcomingHabits.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3 px-1">Upcoming Habits</h2>
            <div className="space-y-3">
              {upcomingHabits.map((habit) => {
                const colorConfig = getColorConfig(habit.color)
                return (
                  <div key={habit.id} className={`${colorConfig.bg} border ${colorConfig.border} rounded-xl p-4 shadow-sm transition hover:shadow-md`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Icon Badge */}
                        <div className={`${colorConfig.badge} w-16 h-16 rounded-lg flex items-center justify-center text-3xl shadow-md`}>
                          {habit.icon}
                        </div>
                        <div>
                          <p className={`font-semibold ${colorConfig.text}`}>{habit.name}</p>
                          <p className="text-sm text-gray-600 mt-1">Every day</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleHabit(habit.id)}
                          className={`px-4 py-2 rounded-lg font-semibold text-white transition hover:shadow-md ${colorConfig.badge}`}
                          type="button"
                        >
                          
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Completed Habits */}
        {completedHabits.length > 0 && (
          <section>
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3 px-1">Completed</h2>
            <div className="space-y-3">
              {completedHabits.map((habit) => {
                const colorConfig = getColorConfig(habit.color)
                return (
                  <div key={habit.id} className="bg-gray-100 border border-gray-200 rounded-xl p-4 shadow-sm opacity-75">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {/* Icon Badge - Completed style */}
                        <div className={`${colorConfig.badge} w-16 h-16 rounded-lg flex items-center justify-center text-3xl shadow-md opacity-70`}>
                          {habit.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-500 line-through">{habit.name}</p>
                          <p className="text-sm text-gray-500 mt-1">{habit.streak} day streak</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleHabit(habit.id)}
                          className="px-4 py-2 rounded-lg font-semibold text-gray-600 bg-gray-300 hover:bg-gray-400 transition"
                          type="button"
                        >
                          
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Add Habit Button */}
        {!showForm && habits.length > 0 && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-emerald-500 text-white font-semibold py-3 rounded-xl hover:bg-emerald-600 transition shadow-md"
          >
            + Add Habit
          </button>
        )}

        {/* Form */}
        {showForm && (
          <section className="bg-white rounded-xl p-5 shadow-md border-2 border-emerald-300">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Habit</h2>

            <div className="space-y-4">
              {/* Icon Picker */}
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-3">Choose Icon</label>
                <div className="grid grid-cols-5 gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewHabitIcon(icon)}
                      className={`p-3 text-2xl rounded-lg transition transform ${
                        newHabitIcon === icon
                          ? "bg-emerald-500 scale-110 shadow-md"
                          : "bg-gray-100 hover:bg-gray-200"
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
                <label className="text-sm font-semibold text-gray-700 block mb-3">Choose Color</label>
                <div className="grid grid-cols-6 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setNewHabitColor(color)}
                      className={`h-10 rounded-lg border-2 transition transform ${
                        newHabitColor.name === color.name
                          ? `${color.badge} border-gray-900 scale-110 shadow-md`
                          : `${color.badge} border-transparent opacity-60 hover:opacity-100`
                      }`}
                      type="button"
                      title={color.label}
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
                  className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-900 rounded-lg hover:bg-gray-300 transition"
                  type="button"
                >
                  Cancel
                </button>
                <button
                  onClick={addHabit}
                  className="flex-1 px-4 py-2 text-sm font-semibold bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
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
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100 mt-8">
            <p className="text-5xl mb-4"></p>
            <p className="text-lg font-semibold text-gray-900">No habits yet</p>
            <p className="text-sm text-gray-500 mt-2">Start building good habits today!</p>
          </div>
        )}
      </div>
    </div>
  )
}
