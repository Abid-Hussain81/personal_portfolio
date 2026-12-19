import card from "@fortawesome/fontawesome-free/svgs/solid/credit-card.svg";
import chat from "@fortawesome/fontawesome-free/svgs/solid/comments.svg";
import figma from "@fortawesome/fontawesome-free/svgs/brands/figma.svg";
import wordpress from "@fortawesome/fontawesome-free/svgs/brands/wordpress-simple.svg";
import arrow from "@fortawesome/fontawesome-free/svgs/solid/arrow-right.svg";
import calendar from "@fortawesome/fontawesome-free/svgs/solid/calendar-check.svg";
import code from "@fortawesome/fontawesome-free/svgs/solid/code.svg";
import gauge from "@fortawesome/fontawesome-free/svgs/solid/gauge-high.svg";
import hotel from "@fortawesome/fontawesome-free/svgs/solid/hotel.svg";
import language from "@fortawesome/fontawesome-free/svgs/solid/language.svg";
import layers from "@fortawesome/fontawesome-free/svgs/solid/layer-group.svg";
import rocket from "@fortawesome/fontawesome-free/svgs/solid/rocket.svg";
import shield from "@fortawesome/fontawesome-free/svgs/solid/shield-halved.svg";
import workflow from "@fortawesome/fontawesome-free/svgs/solid/diagram-project.svg";
import window from "@fortawesome/fontawesome-free/svgs/regular/window-maximize.svg";
import wrench from "@fortawesome/fontawesome-free/svgs/solid/wrench.svg";

type IconAsset = string | { src: string };

export const serviceIcons: Partial<Record<string, IconAsset>> = {
  "api-integrations": layers,
  "web-applications": code,
  "online-payments": card,
  "wordpress-maintenance": wordpress,
  "ai-automation": chat,
  "search-automation": workflow,
  "figma-to-code": figma,
  "multilingual-websites": language,
  "deployment-support": rocket,
  "backend-support": wrench,
  authentication: shield,
  "hotel-websites": hotel,
  "booking-platforms": calendar,
  "website-performance": gauge,
};

export const serviceFlowIcons = { window, code, layers, arrow };

export function ServiceIcon({ asset = code, className = "" }: { asset?: IconAsset; className?: string }) {
  const url = typeof asset === "string" ? asset : asset.src;
  return (
    <span
      className={`services-icon ${className}`}
      style={{ maskImage: `url("${url}")` }}
      aria-hidden="true"
    />
  );
}
