import { Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { BRAND, SERVICES } from "@/lib/data";
import { NEWSLETTER } from "@/constants/testIds";
import MagneticButton from "./MagneticButton";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      setStatus("loading");
      await axios.post(`${API}/newsletter`, { email, source: "footer" });
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("err");
    }
  };

  return (
    <footer className="relative bg-[#0a0a0a] text-white pt-24 md:pt-40 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-radial-purple opacity-60 pointer-events-none" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-end mb-20">
          <div>
            <p className="overline mb-6">Let&apos;s grow your brand</p>
            <h2 className="font-display text-[14vw] md:text-[10vw] leading-[0.9] tracking-tighter">
              <span className="text-gradient">Let’s</span> work.
            </h2>
            <p className="text-white/60 mt-6 max-w-md text-lg">
              Tell us what you’re building. FRAMEVORA will send back a deck in 24 hours.
            </p>
            <MagneticButton
              as={Link}
              to="/contact"
              className="btn-primary mt-8"
            >
              Book a free consultation <span aria-hidden>→</span>
            </MagneticButton>
          </div>

          <form
            onSubmit={submit}
            className="surface p-6 md:p-8 rounded-3xl"
            aria-label="Subscribe to newsletter"
          >
            <p className="overline mb-3">Newsletter</p>
            <p className="text-white text-xl mb-5">
              Weekly notes on creators, retention & the craft of editing.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                data-testid={NEWSLETTER.input}
                required
                className="flex-1 bg-transparent border border-white/15 rounded-full px-5 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[--primary]"
              />
              <button
                type="submit"
                data-testid={NEWSLETTER.submit}
                className="btn-primary !py-3 !px-5"
              >
                {status === "loading" ? "…" : status === "ok" ? "✓" : "Subscribe"}
              </button>
            </div>
            {status === "ok" && (
              <p className="text-[--secondary] text-sm mt-3">
                You’re in. See you Sunday.
              </p>
            )}
            {status === "err" && (
              <p className="text-red-400 text-sm mt-3">Try again in a moment.</p>
            )}
          </form>
        </div>

        <div className="h-px w-full bg-white/10 mb-10" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src={BRAND.logoMark} alt={BRAND.name} className="h-12 w-12 rounded-full object-cover" />
              <span className="font-display text-xl tracking-wider">{BRAND.name}</span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">{BRAND.tagline}</p>
            <p className="text-white/55 text-sm mt-4">{BRAND.location}</p>
            <p className="text-white/55 text-sm">{BRAND.phone}</p>
            <a href={`mailto:${BRAND.email}`} className="text-white/55 text-sm hover:text-white">{BRAND.email}</a>
          </div>
          <div>
            <p className="overline mb-4">Studio</p>
            <ul className="space-y-2 text-white/75">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/blog">Latest Blogs</Link></li>
              <li><Link to="/academy">Academy</Link></li>
            </ul>
          </div>
          <div>
            <p className="overline mb-4">Services</p>
            <ul className="space-y-2 text-white/75">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="overline mb-4">Social</p>
            <ul className="space-y-2 text-white/75">
              {BRAND.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white/45 text-sm">
          <p>© 2026 {BRAND.full}. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/refund">Refund</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
