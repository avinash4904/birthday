import { Cake } from 'lucide-react';

export default function Welcome({ userName, triggerConfetti, setCurrentSection, partyMode }) {
  return (
    <div className="text-center space-y-8">
      <div className={`text-8xl animate-bounce ${partyMode ? 'animate-spin' : ''}`}>
        🎂
      </div>
      <h1 className={`text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse ${partyMode ? 'animate-bounce' : ''}`}>
        HAPPY BIRTHDAY
      </h1>
      <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
        {userName}! 🎉
      </h2>
      <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
        Today is all about celebrating YOU! Get ready for surprises, fun, and lots of birthday magic! ✨
      </p>
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <button
          onClick={triggerConfetti}
          className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-pink-600 hover:to-red-600 transform hover:scale-110 transition-all shadow-lg"
        >
          🎊 Confetti Blast!
        </button>
        <button
          onClick={() => setCurrentSection('cake')}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transform hover:scale-110 transition-all shadow-lg"
        >
          <Cake className="inline mr-2" /> Birthday Cake
        </button>
      </div>
    </div>
  );
}
