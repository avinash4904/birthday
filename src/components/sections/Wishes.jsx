export default function Wishes({ birthdayWishes, newWish, setNewWish, addWish, setCurrentSection }) {
  return (
    <div className="text-center space-y-8">
      <h2 className="text-5xl font-bold text-white mb-8">Birthday Wishes 💌</h2>

      <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 max-w-2xl mx-auto">
        <div className="space-y-6">
          <div className="flex space-x-4">
            <input
              type="text"
              value={newWish}
              onChange={(e) => setNewWish(e.target.value)}
              placeholder="Add a birthday wish..."
              className="flex-1 p-3 border-2 border-pink-300 rounded-xl focus:border-pink-500 focus:outline-none"
            />
            <button
              onClick={addWish}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all"
            >
              Add ✨
            </button>
          </div>

          <div className="space-y-4 max-h-60 overflow-y-auto">
            {birthdayWishes.length === 0 ? (
              <p className="text-white/70 italic">No wishes yet. Add the first one!</p>
            ) : (
              birthdayWishes.map((wish, index) => (
                <div key={index} className="bg-white/30 rounded-xl p-4 text-white">
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">💖</span>
                    <p className="flex-1 text-left">{wish}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentSection('finale')}
        className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transform hover:scale-110 transition-all shadow-lg"
      >
        🎁 Grand Finale
      </button>
    </div>
  );
}
