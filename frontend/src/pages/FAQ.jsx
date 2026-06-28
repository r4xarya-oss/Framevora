import { useState } from "react";
import { Search } from "lucide-react";
import SplitReveal from "@/components/SplitReveal";
import { FAQS } from "@/lib/data";
import { FAQ } from "@/constants/testIds";

export default function FAQPage() {
  const [q, setQ] = useState("");
  const items = FAQS.filter(
    (f) => q === "" || (f.q + f.a).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">FAQ</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            Everything you might<br /><span className="text-gradient">ask</span>.
          </SplitReveal>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the FAQ…"
              className="w-full bg-transparent border border-white/15 rounded-full pl-11 pr-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[--primary]"
            />
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="mx-auto max-w-[900px] px-6 md:px-10 divide-y divide-white/10 border-y border-white/10">
          {items.map((f, i) => (
            <details key={f.q} data-testid={FAQ.item(i)} className="group py-6">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-display text-2xl md:text-3xl text-white pr-6">{f.q}</span>
                <span className="h-10 w-10 rounded-full border border-white/15 grid place-items-center text-white group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="text-white/65 mt-4 max-w-2xl leading-relaxed">{f.a}</p>
            </details>
          ))}
          {items.length === 0 && (
            <p className="text-white/55 py-10">No results — try a different keyword.</p>
          )}
        </div>
      </section>
    </div>
  );
}
