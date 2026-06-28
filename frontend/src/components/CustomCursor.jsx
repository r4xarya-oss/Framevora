import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // disable on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    document.documentElement.classList.add("has-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };
    const speed = 0.18;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const xSetDot = gsap.quickSetter(dot, "x", "px");
    const ySetDot = gsap.quickSetter(dot, "y", "px");
    const xSetRing = gsap.quickSetter(ring, "x", "px");
    const ySetRing = gsap.quickSetter(ring, "y", "px");

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xSetDot(mouse.x);
      ySetDot(mouse.y);
    };
    window.addEventListener("mousemove", onMove);

    let raf;
    const tick = () => {
      pos.x += (mouse.x - pos.x) * speed;
      pos.y += (mouse.y - pos.y) * speed;
      xSetRing(pos.x);
      ySetRing(pos.y);
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onOver = (e) => {
      const t = e.target.closest(
        'a, button, [data-cursor="hover"], input, textarea, select, [role="button"]'
      );
      if (t) {
        ring.classList.add("is-hover");
        const label = t.getAttribute("data-cursor-label");
        ring.textContent = label || "";
        if (t.getAttribute("data-cursor") === "drag")
          ring.classList.add("is-drag");
      }
    };
    const onOut = (e) => {
      const t = e.target.closest(
        'a, button, [data-cursor="hover"], input, textarea, select, [role="button"]'
      );
      if (t) {
        ring.classList.remove("is-hover");
        ring.classList.remove("is-drag");
        ring.textContent = "";
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
