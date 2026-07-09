export default function BorderMotif({ inverted = false }: { inverted?: boolean }) {
  const stroke = inverted ? "#E4C77E" : "#B8862E";
  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-4 md:h-5"
      >
        <line x1="0" y1="4" x2="400" y2="4" stroke={stroke} strokeWidth="1" opacity="0.6" />
        <line x1="0" y1="16" x2="400" y2="16" stroke={stroke} strokeWidth="1" opacity="0.6" />
        {Array.from({ length: 34 }).map((_, i) => (
          <path
            key={i}
            d={`M ${i * 12 + 4} 10 l 4 -6 l 4 6 l -4 6 z`}
            fill={stroke}
            opacity="0.85"
          />
        ))}
      </svg>
    </div>
  );
}
