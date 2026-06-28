import { useState } from "react";
import axios from "axios";
import SplitReveal from "@/components/SplitReveal";
import { POSITIONS } from "@/lib/data";
import { APPLY } from "@/constants/testIds";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Careers() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: POSITIONS[0].title,
    portfolio: "",
    cover: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/applications`, form);
      setDone(true);
      toast.success("Application sent — we’ll reply within 5 days.");
      setForm({ name: "", email: "", role: POSITIONS[0].title, portfolio: "", cover: "" });
    } catch (err) {
      toast.error("Something went wrong. Please email us at support.framevora@gmail.com.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[--bg] text-white">
      <section className="pt-40 pb-16 bg-radial-purple relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
          <p className="overline mb-6">Join us</p>
          <SplitReveal as="h1" className="font-display text-[12vw] md:text-[8vw] leading-[0.95] tracking-tighter">
            Make the studio<br /><span className="text-gradient">better.</span>
          </SplitReveal>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mt-8">
            We hire slowly, pay fairly and protect quiet time. If you care
            deeply about craft and you are tired of agency churn, talk to us.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid md:grid-cols-3 gap-4">
          {[
            ["No agency hustle", "We do not bill by the hour. We bill by the win."],
            ["Async first", "Two team meetings a week, max. The rest is deep work."],
            ["Salary you can plan around", "Top quartile pay, transparent bands, twice a year reviews."],
          ].map(([t, d]) => (
            <div key={t} className="surface rounded-3xl p-7">
              <p className="font-display text-2xl">{t}</p>
              <p className="text-white/60 mt-3">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#0a0a0a]">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <p className="overline mb-4">Open roles</p>
          <SplitReveal as="h2" className="font-display text-4xl md:text-6xl tracking-tighter mb-10">
            Currently <span className="text-gradient">hiring</span>.
          </SplitReveal>
          <div className="space-y-3">
            {POSITIONS.map((p) => (
              <div key={p.title} className="surface rounded-3xl p-6 md:p-8 grid md:grid-cols-[1.5fr_1fr_auto] gap-4 items-center hover:border-white/25 transition-colors">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl">{p.title}</h3>
                  <p className="text-white/60 mt-2">{p.desc}</p>
                </div>
                <p className="text-white/50 text-sm">{p.type}</p>
                <button
                  onClick={() => {
                    setForm((f) => ({ ...f, role: p.title }));
                    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-ghost text-sm"
                >
                  Apply →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply-form" className="py-24">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <p className="overline mb-4">Apply</p>
          <SplitReveal as="h2" className="font-display text-4xl md:text-6xl tracking-tighter mb-10">
            Tell us about <span className="text-gradient">you</span>.
          </SplitReveal>
          {done ? (
            <div data-testid={APPLY.success} className="surface rounded-3xl p-10 text-center">
              <p className="font-display text-3xl">Thanks — application received.</p>
              <p className="text-white/65 mt-3">We read every one. Expect a reply within 5 days.</p>
            </div>
          ) : (
            <form onSubmit={submit} data-testid={APPLY.form} className="surface rounded-3xl p-8 md:p-10 grid gap-5">
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Your name" name="name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid={APPLY.name} />
                <Field label="Email" type="email" name="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} testid={APPLY.email} />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <SelectField label="Role" value={form.role} onChange={(v) => setForm({ ...form, role: v })} options={POSITIONS.map((p) => p.title)} testid={APPLY.role} />
                <Field label="Portfolio URL" name="portfolio" value={form.portfolio} onChange={(v) => setForm({ ...form, portfolio: v })} testid={APPLY.portfolio} />
              </div>
              <TextArea label="Why us? (short cover note)" value={form.cover} onChange={(v) => setForm({ ...form, cover: v })} testid={APPLY.cover} />
              <button data-testid={APPLY.submit} disabled={loading} className="btn-primary justify-center">
                {loading ? "Sending…" : "Send application →"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, onChange, testid, type = "text", required }) {
  return (
    <label className="block group">
      <span className="text-white/55 text-sm block mb-2">{label}</span>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testid}
        className="w-full bg-transparent border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[--primary]"
      />
    </label>
  );
}
function TextArea({ label, value, onChange, testid }) {
  return (
    <label className="block">
      <span className="text-white/55 text-sm block mb-2">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testid}
        rows={5}
        className="w-full bg-transparent border border-white/15 rounded-2xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[--primary]"
      />
    </label>
  );
}
function SelectField({ label, value, onChange, options, testid }) {
  return (
    <label className="block">
      <span className="text-white/55 text-sm block mb-2">{label}</span>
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
