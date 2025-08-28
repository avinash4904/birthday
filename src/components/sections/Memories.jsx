import { Camera, Music, Star } from 'lucide-react';

export default function Memories({ memories, compliments, memoryIndex, setCurrentSection }) {
  return (
    <div className="text-center space-y-8">
      <h2 className="text-5xl font-bold text-white mb-8">Beautiful Memories 💭</h2>

      <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 max-w-3xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">Memories We Share</h3>
            <div className="bg-white/30 rounded-2xl p-6 min-h-[120px] flex items-center justify-center">
              <p className="text-lg text-white font-medium text-center animate-fade-in">
                {memories[memoryIndex]}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">You Are Amazing Because...</h3>
            <div className="bg-white/30 rounded-2xl p-6 min-h-[120px] flex items-center justify-center">
              <p className="text-lg text-white font-medium text-center animate-fade-in">
                {compliments[Math.floor(memoryIndex / 2) % compliments.length]}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl p-4 text-center text-white font-semibold">
            <Camera className="mx-auto mb-2" />
            Photo Moments
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-teal-500 rounded-2xl p-4 text-center text-white font-semibold">
            <Music className="mx-auto mb-2" />
            Our Playlist
          </div>
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-4 text-center text-white font-semibold">
            <Star className="mx-auto mb-2" />
            Adventures
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentSection('wishes')}
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-pink-600 transform hover:scale-110 transition-all shadow-lg"
      >
        💌 Birthday Wishes
      </button>
    </div>
  );
}
