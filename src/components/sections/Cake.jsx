export default function CakeSection({ cakeCandles, setCakeCandles, candlesBlown, blowCandles, setCurrentSection }) {
  return (
    <div className="text-center space-y-8">
      <h2 className="text-5xl font-bold text-white mb-8">Make a Wish! 🕯️</h2>

      <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto">
        <div className="relative">
          <div className="text-6xl mb-4">🎂</div>
          <div className="flex justify-center space-x-2 mb-6">
            {Array.from({ length: cakeCandles }, (_, i) => (
              <div key={i} className={`text-3xl ${candlesBlown ? 'animate-pulse opacity-30' : 'animate-bounce'}`}>
                {candlesBlown ? '💨' : '🕯️'}
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-4">
              <label className="text-white font-semibold">Candles:</label>
              <input
                type="range"
                min="1"
                max="10"
                value={cakeCandles}
                onChange={(e) => setCakeCandles(Number(e.target.value))}
                className="w-32"
              />
              <span className="text-white font-bold text-xl">{cakeCandles}</span>
            </div>

            <button
              onClick={blowCandles}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-110 transition-all shadow-lg"
            >
              💨 Blow Out Candles!
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentSection('memories')}
        className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-green-600 hover:to-teal-600 transform hover:scale-110 transition-all shadow-lg"
      >
        ❤️ Sweet Memories
      </button>
    </div>
  );
}
