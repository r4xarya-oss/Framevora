import { Link } from "react-router-dom";
import { Film, Mic, Image as ImageIcon, Smartphone, Tv, Search, Code2, TrendingUp, Share2, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import SplitReveal from "@/components/SplitReveal";
import { SERVICE } from "@/constants/testIds";

const ICONS = { Film, Mic, Image: ImageIcon, Smartphone, Tv, Search, Code2, TrendingUp, Share2 };

export default function Services() {
  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-20 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Services</p>
          <SplitReveal as="h1" className="font-display text-[11vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            One agency.<br /><span className="text-gradient">Eight</span> growth services.
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mt-10">
            Every service runs on the same editorial system — so your podcast,
            your shorts and your channel feel like they came from the same
            mind. Because they did.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 space-y-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Link
                to={`/services/${s.slug}`}
                key={s.slug}
                data-testid={SERVICE.card(s.slug)}
                className="group block surface rounded-3xl overflow-hidden hover:border-white/25 transition-colors"
              >
                <div className="grid lg:grid-cols-[1fr_1fr] items-stretch">
                  <div className="p-8 md:p-12 flex flex-col gap-6 justify-between">
                    <div className="flex items-center justify-between">
                      <span className="overline text-white/40">
                        0{i + 1} — {s.title}
                      </span>
                      <ArrowUpRight className="text-white/40 group-hover:text-white group-hover:rotate-[-12deg] transition-all" />
                    </div>
                    <h2 className="font-display text-4xl md:text-6xl tracking-tighter leading-[1]">
                      {s.title}
                    </h2>
                    <p className="text-white/65 text-lg max-w-md">{s.short}</p>
                    <div className="flex items-center gap-3 text-[--secondary]">
                      <span className="h-10 w-10 rounded-2xl bg-white/5 border border-white/10 grid place-items-center">
                        <Icon size={18} />
                      </span>
                      <span className="text-sm tracking-wide">Explore service →</span>
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
                    <img
                      src={s.cover}
                      alt={s.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-transparent to-transparent lg:from-[#171717]" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
