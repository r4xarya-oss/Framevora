import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { NAV } from "@/constants/testIds";
import { BRAND } from "@/lib/data";
import MagneticButton from "./MagneticButton";

const LINKS = [
  { to: "/", label: "Home", id: NAV.linkHome },
  { to: "/about", label: "About", id: NAV.linkAbout },
  { to: "/services", label: "Services", id: NAV.linkServices },
  { to: "/academy", label: "Academy", id: NAV.linkAcademy },
  { to: "/careers", label: "Join Us", id: NAV.linkCareers },
  { to: "/blog", label: "Blog", id: NAV.linkBlog },
  { to: "/faq", label: "FAQ", id: NAV.linkFAQ },
  { to: "/contact", label: "Contact", id: NAV.linkContact },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const ctx = gsap.context(() => {
      gsap.from(".menu-item", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "expo.out",
        delay: 0.1,
      });
      gsap.from(".menu-meta", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.6,
      });
    });
    return () => ctx.revert();
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-xl bg-[#0d0d0d]/70 border-b border-white/5"
            : "py-6"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between">
          <Link
            to="/"
            data-testid={NAV.logo}
            className="flex items-center gap-3 text-white font-display tracking-tight"
          >
            <img
              src={BRAND.logoMark}
              alt={BRAND.name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-xl tracking-wider">{BRAND.name}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {LINKS.slice(1, 7).map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={l.id}
                className={({ isActive }) =>
                  `relative text-sm tracking-wide ${
                    isActive ? "text-white" : "text-white/55 hover:text-white"
                  } transition-colors`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton
              as={Link}
              to="/contact"
              data-testid={NAV.cta}
              className="hidden sm:inline-flex btn-primary text-sm py-3 px-5"
            >
              Start your project
              <span aria-hidden>→</span>
            </MagneticButton>
            <button
              data-testid={NAV.menuOpen}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="h-12 w-12 rounded-full border border-white/10 hover:border-white/30 transition-colors flex flex-col gap-1.5 items-center justify-center"
            >
              <span className="block h-px w-5 bg-white" />
              <span className="block h-px w-5 bg-white" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu-overlay">
          <div className="flex items-center justify-between px-6 md:px-10 pt-6">
            <Link
              to="/"
              className="text-white font-display tracking-tight text-xl flex items-center gap-3"
            >
              <img src={BRAND.logoMark} alt={BRAND.name} className="h-10 w-10 rounded-full object-cover" />
              {BRAND.name}
            </Link>
            <button
              data-testid={NAV.menuClose}
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="h-12 w-12 rounded-full border border-white/10 hover:border-white/30 grid place-items-center text-white text-xl"
            >
              ×
            </button>
          </div>

          <div className="flex-1 grid md:grid-cols-[1.4fr_1fr] gap-8 px-6 md:px-10 py-10 md:py-20">
            <nav className="flex flex-col justify-center gap-2 md:gap-3">
              {LINKS.map((l, i) => (
                <div key={l.to} className="overflow-hidden">
                  <Link
                    to={l.to}
                    data-testid={l.id}
                    className="menu-item block font-display text-5xl md:text-7xl lg:text-8xl text-white hover:text-[--secondary] transition-colors leading-[1]"
                    style={{ lineHeight: 1 }}
                  >
                    <span className="text-white/30 text-base align-top mr-4">
                      0{i + 1}
                    </span>
                    {l.label}
                  </Link>
                </div>
              ))}
            </nav>

            <div className="menu-meta self-end space-y-8">
              <div>
                <p className="overline mb-3">Studio</p>
                <p className="text-white/80 text-base md:text-lg max-w-sm">
                  {BRAND.tagline}
                </p>
              </div>
              <div>
                <p className="overline mb-3">Contact</p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-white text-xl md:text-2xl block hover:text-[--secondary]"
                >
                  {BRAND.email}
                </a>
                <p className="text-white/55 mt-2">{BRAND.location}</p>
              </div>
              <div>
                <p className="overline mb-3">Follow</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-white/80">
                  {BRAND.social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
