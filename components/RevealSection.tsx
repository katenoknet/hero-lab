"use client";

import { CSSProperties, ElementType, HTMLAttributes, ReactNode, createElement, useEffect, useState } from "react";

type RevealSectionProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  delay?: number;
} & HTMLAttributes<HTMLElement>;

export function RevealSection<T extends ElementType = "div">({
  as,
  children,
  className = "",
  delay = 0,
  style,
  ...props
}: RevealSectionProps<T>) {
  const Component = as ?? "div";
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!node || isVisible) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const frame = window.requestAnimationFrame(() => setIsVisible(true));

      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.16
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible, node]);

  return createElement(
    Component,
    {
      ref: setNode,
      className: `reveal ${isVisible ? "is-visible" : ""} ${className}`,
      style: { "--reveal-delay": `${delay}ms`, ...style } as CSSProperties,
      ...props
    },
    children
  );
}
