import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SplitReveal({
  as: Tag = "h2",
  children,
  className = "",
  type = "lines, words",
  delay = 0,
  stagger = 0.06,
  y = 100,
  trigger = "self",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const split = new SplitType(el, { types: type });
    const targets =
      type.includes("words") && !type.includes("chars")
        ? split.words
        : type.includes("chars")
        ? split.chars
        : split.lines;
    gsap.set(targets, { yPercent: y, opacity: 0 });
    const tween = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration: 1.1,
      ease: "expo.out",
      stagger,
      delay,
      scrollTrigger:
        trigger === "self"
          ? { trigger: el, start: "top 85%", once: true }
          : undefined,
    });
    return () => {
      tween.kill();
      split.revert();
    };
  }, [type, delay, stagger, y, trigger]);

  return (
    <Tag ref={ref} className={`split-line ${className}`}>
      {children}
    </Tag>
  );
}
