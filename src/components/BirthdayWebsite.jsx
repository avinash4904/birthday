import { useState, useEffect, useRef } from 'react';
import { Heart, Gift, Cake, Star, Sparkles, Music,Camera, MessageCircle } from 'lucide-react';
import Welcome from './sections/Welcome';
import CakeSection from './sections/Cake';
import Memories from './sections/Memories';
import Wishes from './sections/Wishes';
import Finale from './sections/Finale';
import ConfettiPiece from './ConfettiPiece';
import Navigation from './Navigation';
import Background from './Background';

export default function BirthdayWebsite() {
  const [currentSection, setCurrentSection] = useState('welcome');
  const [confettiActive, setConfettiActive] = useState(false);
  const [birthdayWishes, setBirthdayWishes] = useState([]);
  const [newWish, setNewWish] = useState('');
  const [userName, setUserName] = useState('');
  const [showNameInput, setShowNameInput] = useState(true);
  const [partyMode, setPartyMode] = useState(false);
  const [cakeCandles, setCakeCandles] = useState(5);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [memoryIndex, setMemoryIndex] = useState(0);
  const audioRef = useRef(null);

  const memories = [
    "🌟 That time we laughed until our stomachs hurt",
    "🎭 Your amazing dance moves at the party",
    "🍕 Our late-night food adventures",
    "📚 Study sessions that turned into gossip sessions",
    "🌅 Those beautiful sunrise moments we shared",
    "🎮 Gaming marathons and epic victories"
  ];

  const compliments = [
    "You light up every room you enter! ✨",
    "Your smile is absolutely contagious! 😊",
    "You have the most amazing energy! ⚡",
    "Your kindness touches everyone around you! 💝",
    "You're incredibly talented and creative! 🎨",
    "Your friendship means the world! 🌍"
  ];

  useEffect(() => {
    if (confettiActive) {
      const timer = setTimeout(() => setConfettiActive(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [confettiActive]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemoryIndex((prev) => (prev + 1) % memories.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const triggerConfetti = () => {
    setConfettiActive(true);
    setPartyMode(true);
    setTimeout(() => setPartyMode(false), 3000);
  };

  const blowCandles = () => {
    setCandlesBlown(true);
    triggerConfetti();
    setTimeout(() => setCandlesBlown(false), 3000);
  };

  const addWish = () => {
    if (newWish.trim()) {
      setBirthdayWishes([...birthdayWishes, newWish]);
      setNewWish('');
    }
  };

  const startCelebration = () => {
    if (userName.trim()) {
      setShowNameInput(false);
      setCurrentSection('celebration');
      triggerConfetti();
    }
  };

  if (showNameInput) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 max-w-md w-full shadow-2xl transform hover:scale-105 transition-transform">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Birthday Surprise!</h1>
            <p className="text-gray-600 mb-6">Enter the birthday star's name to begin the celebration!</p>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Birthday person's name..."
              className="w-full p-3 border-2 border-pink-300 rounded-xl text-center text-lg focus:border-pink-500 focus:outline-none mb-4"
            />
            <button
              onClick={startCelebration}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl text-lg font-semibold hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all"
            >
              Start the Party! 🎊
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 relative overflow-hidden ${partyMode ? 'animate-pulse' : ''}`}>
      <Background />

      {confettiActive && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
          {[...Array(50)].map((_, i) => (
            <ConfettiPiece key={i} delay={Math.random() * 2} />
          ))}
        </div>
      )}

      <div className="relative z-10 p-6 flex items-center justify-center min-h-screen">
        <div className="max-w-4xl w-full">
          {currentSection === 'welcome' && <Welcome userName={userName} triggerConfetti={triggerConfetti} setCurrentSection={setCurrentSection} partyMode={partyMode} />}
          {currentSection === 'celebration' && <Welcome userName={userName} triggerConfetti={triggerConfetti} setCurrentSection={setCurrentSection} partyMode={partyMode} />}
          {currentSection === 'cake' && <CakeSection cakeCandles={cakeCandles} setCakeCandles={setCakeCandles} candlesBlown={candlesBlown} blowCandles={blowCandles} setCurrentSection={setCurrentSection} />}
          {currentSection === 'memories' && <Memories memories={memories} compliments={compliments} memoryIndex={memoryIndex} setCurrentSection={setCurrentSection} />}
          {currentSection === 'wishes' && <Wishes birthdayWishes={birthdayWishes} newWish={newWish} setNewWish={setNewWish} addWish={addWish} setCurrentSection={setCurrentSection} />}
          {currentSection === 'finale' && <Finale userName={userName} triggerConfetti={triggerConfetti} setCurrentSection={setCurrentSection} />}
        </div>
      </div>

      <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />
    </div>
  );
}
