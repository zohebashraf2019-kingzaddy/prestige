const items = [
  "Precision Haircuts",
  "Beard Sculpting",
  "Hot Towel Treatments",
  "Face Massage",
  "Kids Cuts",
  "Father & Son",
  "Look Good",
  "Feel Good",
];

export default function Marquee({ inverted = false }: { inverted?: boolean }) {
  const row = [...items, ...items];
  return (
    <div
      className={`relative overflow-hidden border-y py-5 ${inverted ? "border-ink bg-white text-ink" : "border-white/10 bg-coal text-white"}`}
      aria-hidden
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-2xl uppercase tracking-[0.08em] sm:text-4xl">
                <span className={i % 2 ? "font-serif normal-case italic opacity-60" : ""}>{t}</span>
                <svg viewBox="0 0 24 24" className="mx-6 h-4 w-4 opacity-50 sm:mx-10" fill="currentColor">
                  <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
