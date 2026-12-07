"use client";

import { motion, useInView, useReducedMotion, type Transition, type Variants } from "framer-motion";
import { AppWindow, ArrowRight, Code, Globe, Layers, Rocket, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const compactCards = [
  { id: "wordpress-maintenance", Icon: Wrench, title: "WordPress development & maintenance", summary: "Build or update Elementor pages, maintain themes and plugins, and troubleshoot issues.", chips: ["WordPress", "Elementor"] },
  { id: "multilingual-websites", Icon: Globe, title: "Multilingual websites", summary: "Give visitors a language choice and your team an easy way to edit each version.", chips: ["Language switcher", "Content editing"] },
  { id: "deployment-support", Icon: Rocket, title: "Website deployment", summary: "Review changes on a preview and release them through GitHub and Vercel.", chips: ["GitHub", "Vercel"] },
] as const;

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
              <div className="expertise-slot-title"><AppWindow size={13} /> Web development</div>
              <div className="expertise-slot-tags"><span>Websites</span><span>Web apps</span></div>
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
      <span><AppWindow size={11} />Frontend</span>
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
      <ScrollReveal className="expertise-card-entry expertise-entry-api" distance={16}>
        <Link className="expertise-card expertise-card-api" href="/services/api-integration">
          <div className="expertise-feature-copy">
            <span className="expertise-badge">Connected systems</span>
            <h3>API &amp; supplier integrations</h3>
            <p>Connect your website or app to business tools, travel suppliers, and booking services through REST or GraphQL.</p>
          </div>
          <ApiVisual reducedMotion={reduceMotion} />
          <ArrowRight className="expertise-arrow" size={15} aria-hidden="true" />
        </Link>
      </ScrollReveal>
      <ScrollReveal className="expertise-card-entry expertise-entry-development" distance={16} delay={.07}>
        <motion.article className="expertise-card expertise-card-development" initial="rest" animate="rest" whileHover={hover}>
          <div className="expertise-feature-copy">
            <span className="expertise-badge">Full-stack development</span>
            <h3>Custom web development</h3>
            <p>Build responsive websites, dashboards, and web apps for your business.</p>
          </div>
          <DevelopmentVisual />
          <div className="expertise-feature-links">
            <Link href="/services#web-applications">Websites &amp; web apps <ArrowRight size={11} aria-hidden="true" /></Link>
            <Link href="/services/hotel-website-design">Hotel website design <ArrowRight size={11} aria-hidden="true" /></Link>
          </div>
        </motion.article>
      </ScrollReveal>
      {compactCards.map((card, index) => (
        <ScrollReveal
          className="expertise-card-entry expertise-entry-compact"
          key={card.id}
          distance={16}
          delay={index * .07}
        >
          <motion.div className="expertise-card expertise-card-compact" initial="rest" animate="rest" whileHover={hover}>
            <h3><Link href={`/services#${card.id}`} className="expertise-compact-link"><card.Icon size={17} aria-hidden="true" />{card.title}</Link></h3>
            <p>{card.summary}</p>
            <div className="expertise-chip-scene" aria-hidden="true">
              {card.chips.map((chip, position) => <motion.span className="expertise-chip" key={chip} custom={position} variants={badgeLift}>{chip}</motion.span>)}
            </div>
            <ArrowRight className="expertise-arrow" size={15} aria-hidden="true" />
          </motion.div>
        </ScrollReveal>
      ))}
    </div>
  );
}
