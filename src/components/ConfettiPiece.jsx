export default function ConfettiPiece({ delay }) {
  return (
    <div
      className="absolute w-3 h-3 opacity-80 animate-pulse"
      style={{
        left: Math.random() * 100 + '%',
        backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#fd79a8'][Math.floor(Math.random() * 6)],
        animationDelay: delay + 's',
        animation: `fall 3s linear infinite ${delay}s`
      }}
    />
  );
}
