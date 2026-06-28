import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Keyboard, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import {
  Film,
  Mic,
  Image as ImageIcon,
  Smartphone,
  Tv,
  Search,
  Code2,
  TrendingUp,
  Share2,
  Play,
  ArrowUpRight,
} from "lucide-react";
import {
  SERVICES,
  STATS,
  TRUSTED,
  PORTFOLIO,
  PROCESS,
  TESTIMONIALS,
  FAQS,
} from "@/lib/data";
import SplitReveal from "@/components/SplitReveal";
import MagneticButton from "@/components/MagneticButton";
import Marquee from "@/components/Marquee";
import { HERO, SERVICE, PORTFOLIO as PT, FAQ as F } from "@/constants/testIds";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { Film, Mic, Image: ImageIcon, Smartphone, Tv, Search, Code2, TrendingUp, Share2 };

// Hoisted Swiper config (avoids new object refs each render)
const SWIPER_MODULES = [EffectCoverflow, Autoplay, Keyboard, Mousewheel];
const SWIPER_AUTOPLAY = { delay: 4500, disableOnInteraction: false };
const SWIPER_KEYBOARD = { enabled: true };
const SWIPER_BREAKPOINTS = {
  768: { slidesPerView: 2.2 },
  1100: { slidesPerView: 2.8 },
};
const SWIPER_COVERFLOW = {
  rotate: 0,
  stretch: 0,
  depth: 80,
  modifier: 1,
  slideShadows: false,
};

export default function Home() {
  const heroRef = useRef(null);
  const portfolioRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // hero mouse parallax mesh
      const hero = heroRef.current;
      const onMove = (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      };
      hero?.addEventListener("mousemove", onMove);

      // floating shapes
      gsap.to(".float-blob-1", { y: -30, repeat: -1, yoyo: true, duration: 4, ease: "sine.inOut" });
      gsap.to(".float-blob-2", { y: 30, repeat: -1, yoyo: true, duration: 5, ease: "sine.inOut" });

      // stats counter
      gsap.utils.toArray(".stat-num").forEach((el) => {
        const text = el.dataset.value;
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        el.textContent = text;
      });

      // horizontal pinned portfolio
      const track = trackRef.current;
      if (track) {
        const width = track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: -width,
          ease: "none",
          scrollTrigger: {
            trigger: portfolioRef.current,
            start: "top top",
            end: () => `+=${width + 200}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }

      // pinned cards stack (process)
      gsap.utils.toArray(".process-card").forEach((card, i, arr) => {
        gsap.fromTo(
          card,
          { yPercent: 0, scale: 1 },
          {
            yPercent: -8 * (arr.length - i),
            scale: 1 - (arr.length - i) * 0.04,
            scrollTrigger: {
              trigger: card,
              start: "top 22%",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      // image reveal masks
      gsap.utils.toArray(".reveal-img").forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: img, start: "top 85%", once: true },
          }
        );
      });

      return () => hero?.removeEventListener("mousemove", onMove);
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[--bg] text-white">
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-radial-purple"
      >
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-noise opacity-50 pointer-events-none mix-blend-overlay" />
        <div
          className="float-blob-1 absolute -top-20 -left-20 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(123,97,255,0.35), transparent 60%)" }}
        />
        <div
          className="float-blob-2 absolute -bottom-32 -right-20 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(157,139,255,0.28), transparent 60%)" }}
        />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 w-full">
          <div className="overline mb-6">✺ FRAMEVORA · Est. 2021 · Dehradun, India</div>
          <SplitReveal
            as="h1"
            className="font-display text-[14vw] md:text-[10vw] leading-[0.88] tracking-tighter"
          >
            <span className="block">Crafting digital</span>
            <span className="block text-gradient italic font-medium">experiences</span>
            <span className="block">that drive results.</span>
          </SplitReveal>
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 mt-12 items-end">
            <p className="text-white/70 text-lg md:text-xl max-w-xl leading-relaxed">
              FRAMEVORA is a full-service digital agency for creators,
              startups and brands. Video editing, YouTube growth, SEO,
              websites and social media — one growth partner under one roof.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                as={Link}
                to="/contact"
                data-testid={HERO.ctaPrimary}
                className="btn-primary"
              >
                Let&apos;s grow your brand <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton
                as={Link}
                to="/services"
                data-testid={HERO.ctaSecondary}
                className="btn-ghost"
              >
                Our services →
              </MagneticButton>
            </div>
          </div>

          <div
            data-testid={HERO.scrollIndicator}
            className="absolute bottom-8 right-6 md:right-10 hidden md:flex flex-col items-center gap-3 text-white/60 text-xs tracking-[0.3em] uppercase"
          >
            <span>Scroll</span>
            <span className="block h-12 w-px bg-white/40 relative overflow-hidden">
              <span className="absolute inset-0 bg-[--primary] animate-[scrollDown_1.8s_linear_infinite]" />
            </span>
          </div>
        </div>
        <style>{`@keyframes scrollDown {0%{transform:translateY(-100%)}100%{transform:translateY(100%)}}`}</style>
      </section>

      {/* TRUSTED */}
      <section className="py-12 border-y border-white/5 bg-[#0a0a0a]">
        <p className="overline text-center mb-4 text-white/40">
          Trusted by creators &amp; brands worldwide
        </p>
        <Marquee items={TRUSTED} />
      </section>

      {/* STATS */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="border-l border-white/10 pl-6">
                <div
                  className="stat-num font-display text-5xl md:text-6xl text-gradient"
                  data-value={s.value}
                >
                  {s.value}
                </div>
                <p className="text-white/55 mt-3 text-sm uppercase tracking-widest">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="grid md:grid-cols-[1fr_1.4fr] gap-10 items-end mb-16">
            <div>
              <p className="overline mb-4">Services</p>
              <SplitReveal
                as="h2"
                className="font-display text-5xl md:text-7xl leading-[1] tracking-tighter"
              >
                One agency. <span className="text-gradient">Every</span> growth lever.
              </SplitReveal>
            </div>
            <p className="text-white/65 text-lg max-w-md md:justify-self-end">
              From cinematic edits to ranking on Google to managing your daily
              social — every output flows through the same growth system, so
              your brand stays recognisable across every platform.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  data-testid={SERVICE.card(s.slug)}
                  className="group surface p-7 rounded-3xl flex flex-col gap-6 hover:border-white/25 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-radial-purple transition-opacity duration-700" />
                  <div className="relative flex items-start justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 grid place-items-center text-[--secondary]">
                      <Icon size={20} />
                    </div>
                    <ArrowUpRight className="text-white/40 group-hover:text-white group-hover:rotate-[-12deg] transition-all" />
                  </div>
                  <div className="relative">
                    <h3 className="font-display text-2xl md:text-3xl text-white">
                      {s.title}
                    </h3>
                    <p className="text-white/55 mt-3">{s.short}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PINNED HORIZONTAL */}
      <section ref={portfolioRef} className="relative overflow-hidden bg-[#0a0a0a]">
        <div className="px-6 md:px-10 pt-24 md:pt-32 mx-auto max-w-[1400px]">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="overline mb-4">Selected work</p>
              <SplitReveal as="h2" className="font-display text-5xl md:text-7xl tracking-tighter">
                Recent <span className="text-gradient">edits</span>.
              </SplitReveal>
            </div>
            <Link to="/services" className="arrow-link text-white/70 hover:text-white hidden md:flex">
              All work <span className="arr">↗</span>
            </Link>
          </div>
        </div>
        <div className="relative h-[80vh] flex items-center">
          <div ref={trackRef} className="flex gap-6 pl-6 md:pl-10 pr-[10vw] will-change-transform">
            {PORTFOLIO.map((p) => (
              <article
                key={p.id}
                data-testid={PT.item(p.id)}
                className="relative w-[70vw] sm:w-[58vw] md:w-[44vw] lg:w-[36vw] aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 group flex-shrink-0"
                data-cursor="hover"
                data-cursor-label="View"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="h-20 w-20 rounded-full glass grid place-items-center">
                    <Play size={28} />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="overline text-[--secondary] mb-2">{p.category}</p>
                  <h3 className="font-display text-2xl md:text-3xl text-white">
                    {p.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED RESULT */}
      <section className="py-24 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
            <img
              src="https://images.pexels.com/photos/8100060/pexels-photo-8100060.jpeg"
              alt="Editing suite"
              className="reveal-img absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-6">
              <p className="overline">Case study · Atlas Records</p>
              <p className="font-display text-2xl mt-2">
                40k → 1.2M subs in 11 months
              </p>
            </div>
          </div>
          <div>
            <p className="overline mb-4">Client results</p>
            <SplitReveal as="h2" className="font-display text-5xl md:text-6xl tracking-tighter leading-[1.05]">
              Numbers that move <span className="text-gradient">the room.</span>
            </SplitReveal>
            <p className="text-white/65 text-lg mt-6 max-w-md">
              We are paid to make taste, but the math has to math. Every
              quarter we ship a transparent report with the receipts.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Avg. CTR uplift", "+184%"],
                ["Avg. retention curve", "+62%"],
                ["Avg. subscriber growth", "9.4×"],
                ["Avg. response time", "< 6 hrs"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-white/70">{k}</span>
                  <span className="font-display text-2xl text-white">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS — pinned stack */}
      <section className="py-24 md:py-32 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="overline mb-4">Our process</p>
          <SplitReveal as="h2" className="font-display text-5xl md:text-7xl tracking-tighter mb-16">
            How we <span className="text-gradient">work</span>.
          </SplitReveal>
        </div>
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 space-y-6">
          {PROCESS.map((p) => (
            <div
              key={p.no}
              className="process-card surface rounded-3xl p-8 md:p-12 grid md:grid-cols-[120px_1fr] gap-6 items-start sticky top-32"
            >
              <span className="font-display text-5xl md:text-6xl text-[--primary]">
                {p.no}
              </span>
              <div>
                <h3 className="font-display text-3xl md:text-4xl tracking-tight">
                  {p.title}
                </h3>
                <p className="text-white/65 mt-4 text-lg max-w-xl">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SWIPER */}
      <section className="py-24 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-end justify-between mb-12">
          <div>
            <p className="overline mb-4">Testimonials</p>
            <SplitReveal as="h2" className="font-display text-5xl md:text-7xl tracking-tighter">
              In their <span className="text-gradient">words</span>.
            </SplitReveal>
          </div>
        </div>
        <Swiper
          modules={SWIPER_MODULES}
          effect="coverflow"
          centeredSlides
          loop
          grabCursor
          slidesPerView={1.4}
          spaceBetween={24}
          autoplay={SWIPER_AUTOPLAY}
          keyboard={SWIPER_KEYBOARD}
          breakpoints={SWIPER_BREAKPOINTS}
          coverflowEffect={SWIPER_COVERFLOW}
          className="!pb-16"
        >
          {TESTIMONIALS.map((t) => (
            <SwiperSlide key={t.name} data-cursor="drag" data-cursor-label="Drag">
              <article className="surface rounded-3xl p-8 md:p-10 h-full mx-auto max-w-[640px]">
                <p className="text-2xl md:text-3xl font-display tracking-tight text-white leading-tight">
                  “{t.body}”
                </p>
                <div className="flex items-center gap-4 mt-8">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-14 w-14 rounded-full object-cover border border-white/10"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-white font-medium">{t.name}</p>
                    <p className="text-white/50 text-sm">{t.role}</p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* FAQ teaser */}
      <section className="py-24 md:py-32 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <p className="overline mb-4">FAQ</p>
          <SplitReveal as="h2" className="font-display text-5xl md:text-6xl tracking-tighter mb-12">
            Common <span className="text-gradient">questions</span>.
          </SplitReveal>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.slice(0, 4).map((f, i) => (
              <details
                key={f.q}
                data-testid={F.item(i)}
                className="group py-6"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-2xl md:text-3xl text-white pr-6">
                    {f.q}
                  </span>
                  <span className="h-10 w-10 rounded-full border border-white/15 grid place-items-center text-white group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-white/65 mt-4 max-w-2xl leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex">
            <MagneticButton as={Link} to="/faq" className="btn-ghost">
              All questions →
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}
