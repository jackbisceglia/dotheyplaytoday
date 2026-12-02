import { createSignal, createUniqueId, onSettled } from "solid-js";

const EYE_LOOK_RADIUS = 1.3;
const EYE_DAMP_DISTANCE = 96;

type BrandMarkProps = {
  readonly class?: string;
};

export function BrandMark(props: BrandMarkProps) {
  let svg: SVGSVGElement | undefined;
  const [pupil, setPupil] = createSignal({ x: 0, y: 0 });
  const pupilStyle = () => ({
    transform: `translate(${pupil().x.toFixed(3)}px, ${pupil().y.toFixed(3)}px)`,
  });
  const uid = createUniqueId();
  const frameId = `mascot-frame-${uid}`;
  const headId = `mascot-head-${uid}`;

  onSettled(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMove = (event: PointerEvent) => {
      if (!svg || event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
      }
      const rect = svg.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      const reach = EYE_LOOK_RADIUS * Math.min(1, distance / EYE_DAMP_DISTANCE);
      const angle = Math.atan2(dy, dx);
      setPupil({
        x: Math.cos(angle) * reach,
        y: Math.sin(angle) * reach,
      });
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPupil({ x: 0, y: 0 });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    reducedMotion.addEventListener("change", handleMotionChange);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  });

  return (
    <svg
      ref={svg}
      class={props.class}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={frameId}>
          <rect width="32" height="32" rx="5" />
        </clipPath>
        <clipPath id={headId}>
          <circle cx="12" cy="27.5" r="19" />
        </clipPath>
      </defs>
      <g clip-path={`url(#${frameId})`}>
        <rect width="32" height="32" fill="var(--ink)" />
        <circle cx="12" cy="27.5" r="19" fill="var(--kelly)" />
        <g clip-path={`url(#${headId})`}>
          <rect x="-8" y="11.6" width="40" height="3.7" fill="var(--paper)" />
        </g>
        <circle cx="6.1" cy="17.25" r="3.85" fill="var(--kelly-deep)" />
        <circle cx="17.1" cy="17.25" r="3.85" fill="var(--kelly-deep)" />
        <circle cx="6.5" cy="16.8" r="3.7" fill="var(--paper)" />
        <circle cx="17.5" cy="16.8" r="3.7" fill="var(--paper)" />
        <circle
          class="mascot-pupil"
          cx="7.9"
          cy="15.7"
          r="1.7"
          fill="var(--ink)"
          style={pupilStyle()}
        />
        <circle
          class="mascot-pupil"
          cx="18.7"
          cy="15.7"
          r="1.7"
          fill="var(--ink)"
          style={pupilStyle()}
        />
      </g>
    </svg>
  );
}
