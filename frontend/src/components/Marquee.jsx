export default function Marquee({ items, speed = 40 }) {
  const list = [...items, ...items];
  return (
    <div className="relative overflow-hidden w-full">
      <div
        className="marquee-track flex gap-16 whitespace-nowrap py-6"
        style={{ animationDuration: `${speed}s` }}
      >
        {list.map((it, i) => (
          <span
            key={`${it}-${i}`}
            className="font-display text-3xl md:text-5xl text-white/35 tracking-tight"
          >
            {it}
            <span className="text-[--primary] mx-8">✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}
