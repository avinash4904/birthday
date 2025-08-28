import { Heart, Star, Sparkles } from 'lucide-react';

export default function Finale({ userName, triggerConfetti, setCurrentSection }) {
  return (
    <div className="text-center space-y-8">
      <div className="animate-bounce">
        <div className="text-8xl mb-4">🎊</div>
      </div>

      <h2 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
        You Are AMAZING!
      </h2>

      <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 max-w-3xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-pink-400 to-red-500 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform">
            <Heart className="mx-auto mb-3 w-12 h-12" />
            <h3 className="font-bold text-xl mb-2">Loved</h3>
            <p>You are cherished by so many people</p>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform">
            <Star className="mx-auto mb-3 w-12 h-12" />
            <h3 className="font-bold text-xl mb-2">Special</h3>
            <p>Your uniqueness lights up the world</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform">
            <Sparkles className="mx-auto mb-3 w-12 h-12" />
            <h3 className="font-bold text-xl mb-2">Inspiring</h3>
            <p>You motivate others to be their best</p>
          </div>
        </div>

        <div className="mt-8 text-xl text-white leading-relaxed">
          <p className="mb-4">
            🌟 May this new year bring you endless joy, incredible adventures, and dreams that come true!
          </p>
          <p className="mb-4">
            🎈 You deserve all the happiness, success, and love that life has to offer!
          </p>
          <p className="font-bold text-2xl text-yellow-300">
            Happy Birthday, {userName}! 🎂✨
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={triggerConfetti}
          className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-pink-600 hover:to-purple-700 transform hover:scale-110 transition-all shadow-lg"
        >
          🎊 One More Celebration!
        </button>
        <button
          onClick={() => setCurrentSection('welcome')}
          className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-teal-600 transform hover:scale-110 transition-all shadow-lg"
        >
          🔄 Start Over
        </button>
      </div>
    </div>
  );
}
