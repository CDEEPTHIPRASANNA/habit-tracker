import { useState, useEffect } from "react"
import Splash from "./components/Splash"
import Onboarding from "./components/Onboarding"
import HomeScreen from "./components/HomeScreen"
import "./style.css"

export default function App() {
  const [screen, setScreen] = useState("splash") // splash, onboarding, home

  useEffect(() => {
    // Show splash for 3 seconds
    const splashTimer = setTimeout(() => {
      const hasSeenOnboarding = localStorage.getItem("hasSeenOnboarding")
      if (hasSeenOnboarding) {
        setScreen("home")
      } else {
        setScreen("onboarding")
      }
    }, 3000)

    return () => clearTimeout(splashTimer)
  }, [])

  const handleOnboardingComplete = () => {
    localStorage.setItem("hasSeenOnboarding", "true")
    setScreen("home")
  }

  return (
    <div className="font-sans bg-slate-50 min-h-screen">
      {screen === "splash" && <Splash />}
      {screen === "onboarding" && <Onboarding onComplete={handleOnboardingComplete} />}
      {screen === "home" && (
        <div className="max-w-md mx-auto px-4 py-6">
          <HomeScreen />
        </div>
      )}
    </div>
  )
}
