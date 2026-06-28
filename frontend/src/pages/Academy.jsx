import { useState } from "react";
import { Search, Play } from "lucide-react";
import SplitReveal from "@/components/SplitReveal";
import { ACADEMY } from "@/lib/data";

const CATS = ["All", "Strategy", "Editing", "Design", "Audio"];

export default function Academy() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const items = ACADEMY.filter(
    (a) =>
      (cat === "All" || a.cat === cat) &&
      (q === "" || a.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Academy</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            Lessons from the <span className="text-gradient">edit bay.</span>
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-xl mt-8">
            Short, sharp lessons on editing, retention, packaging and the
            business of being a creator. Free, forever.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  cat === c
                    ? "bg-white text-black border-white"
                    : "border-white/15 text-white/70 hover:border-white/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative max-w-sm">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search lessons"
              className="w-full bg-transparent border border-white/15 rounded-full pl-11 pr-4 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:border-[--primary]"
            />
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <article key={it.title} className="surface rounded-3xl overflow-hidden group cursor-pointer" data-cursor="hover" data-cursor-label="Watch">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={it.img} alt={it.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="h-14 w-14 rounded-full glass grid place-items-center">
                    <Play size={20} />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="overline text-[--secondary]">{it.cat}</span>
                  <span className="text-white/45 text-xs">{it.minutes} min</span>
                </div>
                <h3 className="font-display text-2xl mt-3">{it.title}</h3>
              </div>
            </article>
          ))}
          {items.length === 0 && (
            <p className="text-white/55 col-span-full">No lessons match your filter.</p>
          )}
        </div>
      </section>
    </div>
  );
}
