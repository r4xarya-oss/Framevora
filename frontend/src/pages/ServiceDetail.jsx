import { Link, useParams, Navigate } from "react-router-dom";
import SplitReveal from "@/components/SplitReveal";
import { SERVICES, FAQS, TESTIMONIALS } from "@/lib/data";
import { FAQ as F } from "@/constants/testIds";

export default function ServiceDetail() {
  const { slug } = useParams();
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return <Navigate to="/services" replace />;

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-20 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <Link to="/services" className="text-white/55 hover:text-white text-sm">
            ← All services
          </Link>
          <p className="overline mt-4 mb-6">{svc.short}</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            {svc.title}
          </SplitReveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-2 gap-12 items-start">
          <div className="rounded-3xl overflow-hidden border border-white/10 sticky top-32">
            <img src={svc.cover} alt={svc.title} className="w-full aspect-[4/3] object-cover" />
          </div>
          <div>
            <p className="overline mb-4">Overview</p>
            <p className="text-white/75 text-lg leading-relaxed">
              We pair senior editors with motion designers and a dedicated
              producer. The output is a content system you can rely on — same
              voice, same pace, every single week.
            </p>

            <p className="overline mt-12 mb-4">Benefits</p>
            <ul className="space-y-3">
              {svc.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-white/80 text-lg">
                  <span className="text-[--primary] mt-2">✺</span>
                  {b}
                </li>
              ))}
            </ul>

            <p className="overline mt-12 mb-4">Workflow</p>
            <ol className="space-y-4">
              {svc.workflow.map((w, i) => (
                <li key={w} className="flex items-start gap-4">
                  <span className="font-display text-2xl text-[--secondary] w-10">0{i + 1}</span>
                  <span className="text-white/80 text-lg">{w}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <p className="overline mb-4">Before / After</p>
          <SplitReveal as="h2" className="font-display text-4xl md:text-6xl tracking-tighter mb-10">
            What changes.
          </SplitReveal>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="surface rounded-3xl p-8">
              <p className="overline text-white/45 mb-3">Before</p>
              <ul className="space-y-3 text-white/65">
                <li>· Inconsistent uploads, missed weeks</li>
                <li>· Edits feel generic, no voice</li>
                <li>· Low CTR thumbnails (3–5%)</li>
                <li>· No content system, all reactive</li>
              </ul>
            </div>
            <div className="surface rounded-3xl p-8 border-[--primary]/40">
              <p className="overline text-[--secondary] mb-3">With Obscura</p>
              <ul className="space-y-3 text-white">
                <li>· 4×/month, every month</li>
                <li>· Cinematic, on-brand, hand-crafted</li>
                <li>· 8–12% CTR average</li>
                <li>· Quarterly strategy + monthly reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <p className="overline mb-4">A client review</p>
          <p className="font-display text-3xl md:text-5xl leading-tight tracking-tight">
            “{TESTIMONIALS[0].body}”
          </p>
          <div className="flex items-center gap-4 mt-8">
            <img src={TESTIMONIALS[0].img} className="h-14 w-14 rounded-full object-cover" alt="" />
            <div>
              <p className="text-white font-medium">{TESTIMONIALS[0].name}</p>
              <p className="text-white/55 text-sm">{TESTIMONIALS[0].role}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <p className="overline mb-4">FAQ</p>
          <SplitReveal as="h2" className="font-display text-4xl md:text-6xl tracking-tighter mb-10">
            Quick answers.
          </SplitReveal>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((f, i) => (
              <details key={f.q} data-testid={F.item(i)} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-display text-xl md:text-2xl text-white pr-6">{f.q}</span>
                  <span className="h-9 w-9 rounded-full border border-white/15 grid place-items-center text-white group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-white/65 mt-3 max-w-2xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 surface rounded-3xl p-10 md:p-16 text-center">
          <p className="overline mb-4">Ready?</p>
          <SplitReveal as="h2" className="font-display text-4xl md:text-6xl tracking-tighter">
            Let’s ship your next <span className="text-gradient">{svc.title.toLowerCase()}</span>.
          </SplitReveal>
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="btn-primary">Start a project →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
