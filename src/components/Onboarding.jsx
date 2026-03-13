import { useState } from "react"

const onboardingSlides = [
  {
    title: "Reading",
    emoji: "",
    bgColor: "bg-gradient-to-br from-yellow-300 to-yellow-100",
    description: "Stay Tuned, Stay Healthy",
    subtitle: "Keep your Habit Healthy, Create, Track & Manage your Daily Habits in simple and Fun Way",
  },
  {
    title: "Running",
    emoji: "",
    bgColor: "bg-gradient-to-br from-pink-400 to-pink-100",
    description: "Stay Tuned, Stay Healthy",
    subtitle: "Keep your Habit Healthy, Create, Track & Manage your Daily Habits in simple and Fun Way",
  },
  {
    title: "Meditation",
    emoji: "",
    bgColor: "bg-gradient-to-br from-purple-400 to-purple-100",
    description: "Stay Tuned, Stay Healthy",
    subtitle: "Keep your Habit Healthy, Create, Track & Manage your Daily Habits in simple and Fun Way",
  },
]

export default function Onboarding({ onComplete }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
    }
  }

  const slide = onboardingSlides[currentSlide]

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Status Bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-gray-900 text-white text-xs">
          <span>9:41</span>
          <div className="flex gap-1">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* Slide Content */}
        <div className={`${slide.bgColor} min-h-96 flex flex-col items-center justify-center p-8 relative`}>
          {/* Large Emoji */}
          <div className="text-9xl mb-6 drop-shadow-lg">{slide.emoji}</div>

          {/* Habit Label */}
          <div className="absolute top-12 left-6 bg-white bg-opacity-80 px-4 py-1 rounded-full">
            <p className="text-xs font-semibold text-gray-700">#{slide.title}</p>
          </div>
        </div>

        {/* Text Content */}
        <div className="px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{slide.description}</h2>
          <p className="text-sm text-gray-600 mb-8">{slide.subtitle}</p>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleNext}
              className="w-full bg-gray-900 text-white font-semibold py-3 rounded-full hover:bg-gray-800 transition"
            >
              {currentSlide === onboardingSlides.length - 1 ? "Get Started" : "Login To Your Account"}
            </button>
            <button className="w-full border-2 border-gray-900 text-gray-900 font-semibold py-3 rounded-full hover:bg-gray-50 transition">
              Create New Account
            </button>
          </div>

          {/* Skip Link */}
          <button
            onClick={onComplete}
            className="mt-4 text-pink-500 text-sm font-semibold hover:text-pink-600"
          >
            Skip Login
          </button>
        </div>

        {/* Indicators */}
        <div className="flex gap-2 justify-center pb-4">
          {onboardingSlides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition ${
                idx === currentSlide ? "w-6 bg-gray-900" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
