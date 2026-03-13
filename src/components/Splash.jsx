export default function Splash() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      {/* Logo & Mascot */}
      <div className="mb-8 text-center">
        <div className="text-8xl mb-4 animate-bounce"></div>
        <h1 className="text-4xl font-bold text-gray-900">Habbitie</h1>
        <p className="text-pink-500 font-semibold text-sm mt-2">Your Daily Habit Partner</p>
      </div>

      {/* Loading Animation */}
      <div className="flex gap-2 mb-12">
        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-center text-xs text-gray-500">
        <p>Made with  by You</p>
      </div>
    </div>
  )
}
