import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import Navigation from "./Navigation";
import Footer from "./Footer";
import CustomCursor from "./CustomCursor";
import SmoothScroll from "./SmoothScroll";

export default function Layout() {
  const { pathname } = useLocation();
  const wipeRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const el = wipeRef.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { scaleY: 1 },
      { scaleY: 0, duration: 0.9, ease: "expo.inOut", transformOrigin: "top" }
    );
  }, [pathname]);

  return (
    <SmoothScroll>
      <CustomCursor />
      <div ref={wipeRef} className="page-wipe" aria-hidden />
      <Navigation />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
