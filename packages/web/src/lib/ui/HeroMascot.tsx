import { createUniqueId } from "solid-js";

export function HeroMascot() {
  const id = createUniqueId();
  return (
    <svg
      class="hero-mascot"
      viewBox="0 0 680 480"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}-kelly`} x2="0" y2="1">
          <stop stop-color="#20b35b" />
          <stop offset=".68" stop-color="var(--kelly)" />
          <stop offset="1" stop-color="#128c45" />
        </linearGradient>
        <linearGradient id={`${id}-white`} x2="0" y2="1">
          <stop stop-color="#fff" />
          <stop offset=".58" stop-color="#fafaf8" />
          <stop offset=".96" stop-color="#ebebe7" />
        </linearGradient>
        <linearGradient id={`${id}-ink`} x2="0" y2="1">
          <stop stop-color="#30322e" />
          <stop offset="1" stop-color="#101410" />
        </linearGradient>
        <linearGradient id={`${id}-orange`} x2="0" y2="1">
          <stop stop-color="#ffa35a" />
          <stop offset="1" stop-color="#f07829" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2="0" y2="1">
          <stop stop-color="#fff" stop-opacity=".4" />
          <stop offset=".33" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <clipPath id={`${id}-head`}>
          <circle cx="340" cy="539" r="320" />
        </clipPath>
        <clipPath id={`${id}-ball`}>
          <circle r="64" />
        </clipPath>
        <g id={`${id}-eye`}>
          <circle cy="3.5" r="77.5" fill="#07592c" opacity=".39" />
          <circle
            r="77"
            fill={`url(#${id}-white)`}
            stroke="#0a6436"
            stroke-opacity=".45"
            stroke-width="2"
          />
          <circle cy="-1" r="74" stroke={`url(#${id}-rim)`} stroke-width="3" />
        </g>
        <g id={`${id}-pupil`}>
          <circle
            r="35"
            fill={`url(#${id}-ink)`}
            stroke="#0c100b"
            stroke-width="1.6"
          />
          <circle cy="1" r="33" stroke={`url(#${id}-rim)`} stroke-width="1.4" />
        </g>
      </defs>

      <circle
        cx="340"
        cy="539"
        r="320"
        fill={`url(#${id}-kelly)`}
        stroke="#09763b"
        stroke-width="2.5"
      />
      <g class="hero-face">
        <g clip-path={`url(#${id}-head)`}>
          <circle
            cx="340"
            cy="539"
            r="320"
            stroke={`url(#${id}-rim)`}
            stroke-width="7"
          />
          <rect y="271" width="680" height="62" fill={`url(#${id}-white)`} />
        </g>
        <g transform="translate(0 375)">
          <use href={`#${id}-eye`} x="236" />
          <use href={`#${id}-eye`} x="415" />
          <g class="hero-gaze">
            <use href={`#${id}-pupil`} x="236" />
            <use href={`#${id}-pupil`} x="415" />
          </g>
        </g>
      </g>

      <g class="hero-roll">
        <ellipse
          cx="340"
          cy="219"
          rx="29"
          ry="4"
          fill="#052813"
          opacity=".18"
        />
        <g transform="translate(340 154)">
          <circle r="65" cy="1" fill="#b34d16" />
          <circle
            r="64"
            fill={`url(#${id}-orange)`}
            stroke="#b34d16"
            stroke-width="1.7"
          />
          <g clip-path={`url(#${id}-ball)`}>
            <path
              class="hero-seams"
              d="M-65 0H65M0 -65V65M-45 -49Q8 0 -45 49M45 -49Q-8 0 45 49"
              stroke="#683518"
              stroke-width="3.6"
            />
          </g>
          <circle r="62.4" stroke={`url(#${id}-rim)`} stroke-width="3" />
        </g>
      </g>
    </svg>
  );
}
