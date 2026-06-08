"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  /** CSS transition-delay tier: 0 = none, 1–4 = 80/160/240/320ms */
  delay?: 0 | 1 | 2 | 3 | 4;
}

/**
 * Wraps children in a div that fades up into view when scrolled into the
 * viewport. Uses the `.reveal` / `.is-visible` CSS classes defined in
 * index.css — no external animation library required.
 */
export default function AnimateOnScroll({
  children,
  className = "",
  delay = 0,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -44px 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const delayClass = delay > 0 ? `reveal-delay-${delay}` : "";

  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
