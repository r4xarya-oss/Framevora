import { Link } from "react-router-dom";
import SplitReveal from "@/components/SplitReveal";
import { TIMELINE, STATS } from "@/lib/data";

export default function About() {
  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-20 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">About the studio</p>
          <SplitReveal as="h1" className="font-display text-[11vw] md:text-[7.5vw] leading-[0.95] tracking-tighter">
            A studio for <span className="text-gradient italic">slow craft</span>
            <span className="block">and fast turnarounds.</span>
          </SplitReveal>
          <div className="grid md:grid-cols-[1.4fr_1fr] gap-10 mt-12 items-end">
            <p className="text-white/70 text-lg md:text-xl max-w-2xl leading-relaxed">
              FRAMEVORA was started by a small editing collective in Dehradun
              who wanted to build a complete digital growth partner — not just
              another editing studio. Five years later, we run the entire
              growth stack for some of the most ambitious creators and brands.
            </p>
            <img
              src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg"
              alt="Studio space"
              className="rounded-3xl border border-white/10 aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid md:grid-cols-2 gap-12">
          <div className="surface rounded-3xl p-10">
            <p className="overline mb-4">Mission</p>
            <p className="font-display text-3xl md:text-4xl leading-tight">
              Help the people we work with make the best work of their lives —
              and ship it weekly.
            </p>
          </div>
          <div className="surface rounded-3xl p-10">
            <p className="overline mb-4">Vision</p>
            <p className="font-display text-3xl md:text-4xl leading-tight">
              The most considered digital agency in the country. Editorial-
              first, algorithm-aware, never generic.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <p className="overline mb-4">Journey</p>
          <SplitReveal as="h2" className="font-display text-5xl md:text-6xl tracking-tighter mb-14">
            How we got <span className="text-gradient">here</span>.
          </SplitReveal>
          <ol className="relative border-l border-white/10 pl-8 space-y-12">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-[--primary] pulse-dot" />
                <p className="overline text-[--secondary]">{t.year}</p>
                <h3 className="font-display text-3xl mt-2">{t.title}</h3>
                <p className="text-white/65 mt-3 max-w-xl">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="surface rounded-3xl p-6">
                <div className="font-display text-4xl md:text-5xl text-gradient">{s.value}</div>
                <p className="text-white/55 mt-2 text-sm uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="overline mb-4">The studio</p>
          <SplitReveal as="h2" className="font-display text-5xl md:text-7xl tracking-tighter mb-14">
            Behind the <span className="text-gradient">screens</span>.
          </SplitReveal>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              "https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg",
              "https://images.pexels.com/photos/36389508/pexels-photo-36389508.jpeg",
              "https://images.pexels.com/photos/3411420/pexels-photo-3411420.jpeg",
              "https://images.pexels.com/photos/8100060/pexels-photo-8100060.jpeg",
              "https://images.pexels.com/photos/6953867/pexels-photo-6953867.jpeg",
              "https://images.pexels.com/photos/6621416/pexels-photo-6621416.jpeg",
            ].map((u, i) => (
              <div key={i} className={`relative rounded-3xl overflow-hidden border border-white/10 ${i % 3 === 1 ? "md:translate-y-10" : ""}`}>
                <img src={u} alt="" className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
          <div className="mt-16 flex">
            <Link to="/careers" className="btn-primary">Join the studio →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
