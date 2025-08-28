export default function Navigation({ currentSection, setCurrentSection }) {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 flex space-x-2">
      {['welcome', 'cake', 'memories', 'wishes', 'finale'].map((section, index) => (
        <button
          key={section}
          onClick={() => setCurrentSection(section)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            currentSection === section
              ? 'bg-white text-purple-600 shadow-lg scale-110'
              : 'bg-white/30 text-white hover:bg-white/50'
          }`}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}
