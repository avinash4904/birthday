export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-float"
          style={{
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animationDelay: Math.random() * 5 + 's',
            fontSize: Math.random() * 20 + 20 + 'px',
          }}
        >
          {['🎈', '🎊', '⭐', '💖', '🌟', '🎁'][Math.floor(Math.random() * 6)]}
        </div>
      ))}
    </div>
  );
}
