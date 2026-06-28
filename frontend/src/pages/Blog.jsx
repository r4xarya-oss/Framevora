import { useState } from "react";
import SplitReveal from "@/components/SplitReveal";
import { BLOG } from "@/lib/data";

const CATS = ["All", "Strategy", "Design", "Audio", "Editing"];

export default function Blog() {
  const [cat, setCat] = useState("All");
  const items = BLOG.filter((b) => cat === "All" || b.cat === cat);
  const [feat, ...rest] = items;

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Field notes</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            The <span className="text-gradient">journal</span>.
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-xl mt-8">
            Essays, breakdowns and case studies from inside the studio.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                cat === c ? "bg-white text-black border-white" : "border-white/15 text-white/70 hover:border-white/40"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {feat && (
        <section className="pb-12">
          <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-[1.4fr_1fr] gap-8 items-stretch">
            <article className="surface rounded-3xl overflow-hidden">
              <img src={feat.img} alt={feat.title} className="aspect-[16/10] w-full object-cover" />
            </article>
            <article className="surface rounded-3xl p-8 md:p-10 flex flex-col justify-end">
              <p className="overline text-[--secondary] mb-3">Featured · {feat.cat}</p>
              <h2 className="font-display text-3xl md:text-5xl tracking-tighter leading-tight">{feat.title}</h2>
              <p className="text-white/65 mt-4">{feat.excerpt}</p>
              <p className="text-white/45 mt-6 text-sm">{feat.author} · {feat.readMin} min read</p>
            </article>
          </div>
        </section>
      )}

      <section className="pb-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((b) => (
            <article key={b.slug} className="surface rounded-3xl overflow-hidden group cursor-pointer" data-cursor="hover" data-cursor-label="Read">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={b.img} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <span className="overline text-[--secondary]">{b.cat}</span>
                <h3 className="font-display text-2xl mt-3">{b.title}</h3>
                <p className="text-white/45 mt-4 text-sm">{b.author} · {b.readMin} min</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
