import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import SplitReveal from "@/components/SplitReveal";
import MagneticButton from "@/components/MagneticButton";
import { BRAND, SERVICE_OPTIONS } from "@/lib/data";
import { CONTACT } from "@/constants/testIds";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const BUDGETS = ["< ₹25k / mo", "₹25k – ₹60k / mo", "₹60k – ₹1.2L / mo", "₹1.2L+ / mo", "One-off project"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: SERVICE_OPTIONS[0],
    budget: BUDGETS[1],
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setDone(true);
      toast.success("Got it — we’ll be back to you within 24 hours.");
    } catch {
      toast.error("Something went wrong. Email support.framevora@gmail.com.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Contact</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            Start a <span className="text-gradient italic">project</span>.
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mt-8">
            Tell us what you are working on. We reply within 24 hours with a
            short Loom, a deck and next steps.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid lg:grid-cols-[1.4fr_1fr] gap-10">
          {done ? (
            <div data-testid={CONTACT.success} className="surface rounded-3xl p-10 md:p-16 text-center">
              <p className="font-display text-4xl md:text-5xl">We’ve got it.</p>
              <p className="text-white/65 mt-4 text-lg max-w-md mx-auto">
                Thanks — our team is reading your brief right now. Expect a
                deck within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} data-testid={CONTACT.form} className="surface rounded-3xl p-8 md:p-10 grid gap-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Floating label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid={CONTACT.name} required />
                <Floating label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} testid={CONTACT.email} required />
              </div>
              <Floating label="Company / channel" value={form.company} onChange={(v) => setForm({ ...form, company: v })} testid={CONTACT.company} />
              <div className="grid md:grid-cols-2 gap-5">
                <Select label="Service" value={form.service} onChange={(v) => setForm({ ...form, service: v })} options={SERVICE_OPTIONS} testid={CONTACT.service} />
                <Select label="Budget" value={form.budget} onChange={(v) => setForm({ ...form, budget: v })} options={BUDGETS} testid={CONTACT.budget} />
              </div>
              <Area label="Tell us about your project" value={form.message} onChange={(v) => setForm({ ...form, message: v })} testid={CONTACT.message} required />
              <MagneticButton type="submit" data-testid={CONTACT.submit} className="btn-primary justify-center">
                {loading ? "Sending…" : "Send brief →"}
              </MagneticButton>
            </form>
          )}

          <aside className="space-y-8">
            <div className="surface rounded-3xl p-7">
              <p className="overline mb-2">Direct</p>
              <a href={`mailto:${BRAND.email}`} className="font-display text-2xl block hover:text-[--secondary]">
                {BRAND.email}
              </a>
              <p className="text-white/60 mt-1">{BRAND.phone}</p>
            </div>
            <div className="surface rounded-3xl p-7">
              <p className="overline mb-2">Studio</p>
              <p className="text-white">FRAMEVORA</p>
              <p className="text-white/55 text-sm">Dehradun, Uttarakhand, India</p>
            </div>
            <div className="rounded-3xl overflow-hidden border border-white/10 aspect-[4/3]">
              <iframe
                title="Dehradun map"
                src="https://www.google.com/maps?q=Dehradun,Uttarakhand,India&output=embed"
                className="w-full h-full grayscale invert opacity-80"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Floating({ label, value, onChange, testid, type = "text", required }) {
  return (
    <label className="relative block">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        data-testid={testid}
        placeholder=" "
        className="peer w-full bg-transparent border border-white/15 rounded-2xl px-4 pt-6 pb-3 text-white focus:outline-none focus:border-[--primary]"
      />
      <span className="absolute left-4 top-3 text-xs text-white/45 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:top-3 peer-focus:text-xs">
        {label}
      </span>
    </label>
  );
}
function Area({ label, value, onChange, testid, required }) {
  return (
    <label className="relative block">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        data-testid={testid}
        rows={5}
        placeholder=" "
        className="peer w-full bg-transparent border border-white/15 rounded-2xl px-4 pt-6 pb-3 text-white focus:outline-none focus:border-[--primary]"
      />
      <span className="absolute left-4 top-3 text-xs text-white/45">{label}</span>
    </label>
  );
}
function Select({ label, value, onChange, options, testid }) {
  return (
    <label className="block">
      <span className="text-xs text-white/45 block mb-2">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testid}
        className="w-full bg-[#171717] border border-white/15 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-[--primary]"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
