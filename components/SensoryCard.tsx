"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";

type CommonProps = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees along each axis. Pass 0 for flat cards with buttons inside. */
  tilt?: number;
  /** Subtle vertical lift in px on fine-pointer hover. */
  lift?: number;
};

type LinkCardProps = CommonProps & {
  href: string;
  as?: never;
};

type ElementCardProps = CommonProps & {
  href?: never;
  as?: "div" | "article";
};

type SensoryCardProps = LinkCardProps | ElementCardProps;

export default function SensoryCard({
  children,
  className = "",
  tilt = 1.8,
  lift = 2,
  href,
  as = "div",
}: SensoryCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    el.style.setProperty("--mx", `${x.toFixed(1)}px`);
    el.style.setProperty("--my", `${y.toFixed(1)}px`);
    el.style.setProperty("--pointer-active", "1");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduceMotion && tilt > 0 && rect.width > 0 && rect.height > 0) {
      const nx = (x / rect.width - 0.5) * 2; // -1 to 1
      const ny = (y / rect.height - 0.5) * 2; // -1 to 1
      const rotateY = nx * tilt;
      const rotateX = -ny * tilt;
      el.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      el.style.setProperty("--ty", `${-lift}px`);
    } else if (!reduceMotion && lift > 0) {
      el.style.setProperty("--ty", `${-lift}px`);
    }
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    el.dataset.active = "true";
    updatePointer(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const { clientX, clientY } = event;
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
    }
    frameRef.current = window.requestAnimationFrame(() => {
      updatePointer(clientX, clientY);
      frameRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const el = ref.current;
    if (!el) return;
    el.dataset.active = "false";
    el.style.setProperty("--pointer-active", "0");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--ty", "0px");
  };

  const sharedProps = {
    onPointerEnter: handlePointerEnter,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: `sensory-card ${className}`.trim(),
  };

  if (href) {
    return (
      <Link
        href={href}
        ref={(node) => {
          ref.current = node;
        }}
        {...sharedProps}
      >
        {children}
      </Link>
    );
  }

  if (as === "article") {
    return (
      <article
        ref={(node) => {
          ref.current = node;
        }}
        {...sharedProps}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      {...sharedProps}
    >
      {children}
    </div>
  );
}
