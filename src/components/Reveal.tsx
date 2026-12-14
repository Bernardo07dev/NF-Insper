"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "curtain" | "scale";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      transitionDelay: `${delay}ms`,
    };

    if (variant === "curtain") {
      return {
        ...base,
        clipPath: visible ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
        transform: visible ? "translateY(0)" : "translateY(24px)",
        opacity: visible ? 1 : 0,
      };
    }

    if (variant === "scale") {
      return {
        ...base,
        transform: visible ? "translateY(0) scale(1)" : "translateY(28px) scale(0.96)",
        opacity: visible ? 1 : 0,
      };
    }

    return {
      ...base,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      opacity: visible ? 1 : 0,
    };
  };

  return (
    <div ref={ref} className={className}>
      <div
        style={getStyle()}
        className="transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity,clip-path]"
      >
        {children}
      </div>
    </div>
  );
}
