"use client";

import { motion, useInView, useReducedMotion, type Transition, type Variants } from "framer-motion";
import { AppWindow, ArrowRight, Code, CreditCard, Layers } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { featuredServices } from "@/data/services";

const spring = { type: "spring", stiffness: 280, damping: 22 } satisfies Transition;
const badgeLift: Variants = {
  rest: { y: 0, z: 0, rotateX: 0, transition: spring },
  lift: (index: number) => ({ y: -4 - index * 2, z: 12 + index * 5, rotateX: -6, transition: spring }),
};
const slotFan: Variants = {
  rest: (index: number) => ({ x: index * 8, y: -index * 10, z: -index * 16, rotateZ: -index * 4, transition: spring }),
  lift: (index: number) => ({ x: index * 23, y: -index * 16, z: -index * 27, rotateZ: -index * 9, transition: spring }),
};

function DevelopmentVisual() {
  return (
    <div className="expertise-development" aria-hidden="true">
      <div className="expertise-development-deck">
        {[2, 1, 0].map((layer) => (
          <motion.div key={layer} className="expertise-slot" data-layer={layer} custom={layer} variants={slotFan}>
            {layer === 0 && <>
              <div className="expertise-slot-title"><AppWindow size={13} /> Dashboard</div>
              <div className="expertise-slot-tags"><span>Account</span><span>Billing</span></div>
            </>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ApiVisual({ reducedMotion }: { reducedMotion: boolean | null }) {
  const flow = useRef<HTMLDivElement>(null);
  const inView = useInView(flow);
  return (
    <div className="expertise-api-flow" ref={flow} data-playing={inView && !reducedMotion} aria-hidden="true">
      <div className="expertise-api-rail"><span /></div>
      <span><AppWindow size={11} />Search</span>
      <span><Code size={11} />API</span>
      <span><Layers size={11} />Supplier</span>
    </div>
  );
}

export function ExpertiseGrid() {
  const grid = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = grid.current;
    if (!element) return;
    const tiles = [...element.querySelectorAll<HTMLElement>(".expertise-card")];
    const spotlight = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let pointer: { x: number; y: number } | undefined;
    let frame = 0;

    const clear = () => {
      pointer = undefined;
      delete element.dataset.spotlight;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const update = () => {
      frame = 0;
      if (!pointer) return;
      const { x, y } = pointer;
      const bounds = element.getBoundingClientRect();
      if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) {
        clear();
        return;
      }

      const positions = tiles.map(tile => tile.getBoundingClientRect());
      tiles.forEach((tile, index) => {
        const { left, top } = positions[index];
        tile.style.setProperty("--expertise-x", `${x - left}px`);
        tile.style.setProperty("--expertise-y", `${y - top}px`);
      });
      element.dataset.spotlight = "true";
    };

    const schedule = () => {
      if (pointer && !frame) frame = requestAnimationFrame(update);
    };
    const move = (event: PointerEvent) => {
      if (!spotlight.matches || event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", clear);
    spotlight.addEventListener("change", clear);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("blur", clear);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", clear);
      spotlight.removeEventListener("change", clear);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("blur", clear);
      clear();
    };
  }, []);

  const hover = reduceMotion ? undefined : "lift";

  return (
    <div className="expertise-grid" ref={grid}>
      {featuredServices.map((service, index) => (
        <ScrollReveal key={service.id} className="expertise-card-entry" distance={16} delay={index * .07}>
          <motion.article className="expertise-card" data-service={service.id} initial="rest" animate="rest" whileHover={hover}>
            <div className="expertise-feature-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
            <div className="expertise-visual">
              {service.id === "booking-platforms" && <ApiVisual reducedMotion={reduceMotion} />}
              {service.id === "web-applications" && <DevelopmentVisual />}
              {service.id === "online-payments" && (
                <div className="expertise-chip-scene" aria-hidden="true">
                  <CreditCard size={18} />
                  {["Checkout", "Verified", "Paid"].map((chip, position) => (
                    <motion.span className="expertise-chip" key={chip} custom={position} variants={badgeLift}>{chip}</motion.span>
                  ))}
                </div>
              )}
            </div>
            <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground marker:text-[var(--sage-action-edge)]">
              {service.deliverables.map(item => <li key={item}>{item}</li>)}
            </ul>
            <div className="expertise-feature-links">
              <Link href={`/services/${service.slug}`}>{service.action} <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
          </motion.article>
        </ScrollReveal>
      ))}
    </div>
  );
}
