import { useEffect, useState } from "react"
import { loadHabits, saveHabits } from "../utils/habitStorage"

const colorOptions = [
  { name: "blue", label: "Blue", bg: "bg-blue-50", badge: "bg-blue-500", border: "border-blue-200", text: "text-blue-900", light: "bg-blue-100" },
  { name: "orange", label: "Orange", bg: "bg-orange-50", badge: "bg-orange-500", border: "border-orange-200", text: "text-orange-900", light: "bg-orange-100" },
  { name: "purple", label: "Purple", bg: "bg-purple-50", badge: "bg-purple-500", border: "border-purple-200", text: "text-purple-900", light: "bg-purple-100" },
  { name: "pink", label: "Pink", bg: "bg-pink-50", badge: "bg-pink-500", border: "border-pink-200", text: "text-pink-900", light: "bg-pink-100" },
  { name: "emerald", label: "Green", bg: "bg-emerald-50", badge: "bg-emerald-500", border: "border-emerald-200", text: "text-emerald-900", light: "bg-emerald-100" },
  { name: "red", label: "Red", bg: "bg-red-50", badge: "bg-red-500", border: "border-red-200", text: "text-red-900", light: "bg-red-100" },
]

const habitTemplates = [
  { name: "Meditation", emoji: "", color: "blue", icon: "" },
  { name: "Yoga", emoji: "", color: "pink", icon: "" },
  { name: "Tennis", emoji: "", color: "orange", icon: "" },
  { name: "Workout", emoji: "", color: "purple", icon: "" },
  { name: "Running", emoji: "", color: "red", icon: "" },
  { name: "Reading", emoji: "", color: "emerald", icon: "" },
]

export default function HomeScreen() {
  const [habits, setHabits] = useState([])
  const [showTemplates, setShowTemplates] = useState(false)

  useEffect(() => {
    const saved = loadHabits()
    if (saved.length === 0) {
      const defaults = [
        { id: 1, name: "8 Hour Sleep", emoji: "", color: "purple", doneToday: true, streak: 0, daysActive: 4 },
        { id: 2, name: "Ice Bath", emoji: "", color: "red", doneToday: false, streak: 0, daysActive: 2 },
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

  const addHabitFromTemplate = (template) => {
    const newHabit = {
      id: Date.now(),
      name: template.name,
      emoji: template.icon,
      color: template.color,
      doneToday: false,
      streak: 0,
      daysActive: 0,
    }
    const updated = [...habits, newHabit]
    setHabits(updated)
    saveHabits(updated)
    setShowTemplates(false)
  }

  const getColorConfig = (colorName) => {
    return colorOptions.find((c) => c.name === colorName) || colorOptions[4]
  }

  const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Header */}
        <header className="pt-4">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Good Afternoon</h1>
              <p className="text-sm text-gray-500 mt-1">32C</p>
            </div>
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-sm font-bold text-white shadow-lg">
              RT
            </div>
          </div>
        </header>

        {/* Habits Progress Section */}
        {habits.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide px-1">Habits Progress</h2>
            <div className="space-y-3">
              {habits.map((habit) => {
                const colorConfig = getColorConfig(habit.color)
                return (
                  <div key={habit.id} className={`${colorConfig.bg} border ${colorConfig.border} rounded-2xl p-5 shadow-sm transition hover:shadow-md`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        {/* Icon Badge */}
                        <div className={`${colorConfig.badge} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md`}>
                          {habit.emoji}
                        </div>
                        <div>
                          <h3 className={`font-bold text-lg ${colorConfig.text}`}>{habit.name}</h3>
                          <p className="text-sm text-gray-600 mt-1">{habit.daysActive} Days</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleHabit(habit.id)}
                        className={`px-4 py-2 rounded-lg font-semibold text-white transition ${
                          habit.doneToday ? `${colorConfig.badge}` : "bg-gray-300"
                        }`}
                      >
                        
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className={`${colorConfig.badge} h-full rounded-full transition-all duration-300`}
                          style={{ width: `${(habit.daysActive / 7) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Day Indicators */}
                    <div className="flex gap-1 justify-between">
                      {dayLabels.map((day, idx) => (
                        <button
                          key={idx}
                          className={`flex-1 py-1 text-xs font-semibold rounded transition ${
                            idx < habit.daysActive
                              ? `${colorConfig.badge} text-white`
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="text-red-500 text-xs mt-3 hover:text-red-700 font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Create Habits Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Create Habits</h2>
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="text-pink-500 font-semibold text-sm hover:text-pink-600"
            >
              {showTemplates ? "Hide" : "Create"} +
            </button>
          </div>

          {showTemplates ? (
            <div className="grid grid-cols-2 gap-3">
              {habitTemplates.map((template) => {
                const colorConfig = getColorConfig(template.color)
                return (
                  <button
                    key={template.name}
                    onClick={() => addHabitFromTemplate(template)}
                    className={`${colorConfig.bg} border-2 ${colorConfig.border} rounded-2xl p-6 flex flex-col items-center justify-center gap-2 transition hover:shadow-lg`}
                  >
                    <div className="text-4xl">{template.emoji}</div>
                    <p className={`font-semibold ${colorConfig.text} text-sm`}>{template.name}</p>
                    <p className="text-xs text-gray-600">Everyday</p>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
              <p className="text-4xl mb-3">+</p>
              <p className="text-sm font-semibold text-gray-900">Create Your Custom Habit</p>
              <p className="text-xs text-gray-600 mt-1">Click Create to add a new habit</p>
            </div>
          )}
        </section>

        {/* Empty State */}
        {habits.length === 0 && !showTemplates && (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100 mt-8">
            <p className="text-5xl mb-4"></p>
            <p className="text-lg font-semibold text-gray-900">No habits yet</p>
            <p className="text-sm text-gray-600 mt-2">Click Create to start your habit journey!</p>
          </div>
        )}
      </div>
    </div>
  )
}
