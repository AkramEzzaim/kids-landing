/*
 * Shared inline SVG icons for the kids hub page (ported from
 * AkramEzzaim/kids-landing, src/app/page.tsx). Styled entirely by
 * kids-hub.css classes.
 */

export type OutcomeIconName = "shield" | "calendar" | "microphone" | "route";

export function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h10" />
      <path d="m10.5 5.5 4.5 4.5-4.5 4.5" />
    </svg>
  );
}

export function VerifiedIcon() {
  return (
    <svg className="verified-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="m8.8 2.4 2.4 1.4 2.8-.2 1.2 2.5 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-1.2 2.5-2.8-.2-2.4 1.4-2.4-1.4-2.8.2-1.2-2.5L0 13l.8-2.7L0 7.6l2.4-1.5 1.2-2.5 2.8.2 2.4-1.4Z" />
      <path d="m5.4 10.2 2.1 2.1 4.8-5" />
    </svg>
  );
}

export function OutcomeIcon({ name }: { name: OutcomeIconName }) {
  return (
    <svg className="outcome-icon" viewBox="0 0 48 48" aria-hidden="true">
      {name === "shield" ? (
        <>
          <path d="M24 5c6 5 12 6 17 6v12c0 10-7 17-17 21C14 40 7 33 7 23V11c5 0 11-1 17-6Z" />
          <path d="m24 15 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L24 15Z" />
        </>
      ) : null}
      {name === "calendar" ? (
        <>
          <rect x="7" y="10" width="34" height="31" rx="4" />
          <path d="M15 6v9M33 6v9M7 19h34M15 26h5M28 26h5M15 33h5M28 33h5" />
        </>
      ) : null}
      {name === "microphone" ? (
        <>
          <rect x="17" y="5" width="14" height="27" rx="7" />
          <path d="M11 23a13 13 0 0 0 26 0M24 36v7M17 43h14" />
        </>
      ) : null}
      {name === "route" ? (
        <>
          <path d="M24 27s9-7 9-15a9 9 0 1 0-18 0c0 8 9 15 9 15Z" />
          <circle cx="24" cy="12" r="3" />
          <path d="M15 26c-6 1-10 4-10 8 0 5 8 8 19 8s19-3 19-8c0-4-4-7-10-8" />
        </>
      ) : null}
    </svg>
  );
}

export function OutcomeCardGraphic({ name }: { name: OutcomeIconName }) {
  return (
    <svg
      className={`outcome-card-graphic outcome-card-graphic-${name}`}
      viewBox="0 0 360 260"
      aria-hidden="true"
      focusable="false"
    >
      {name === "shield" ? (
        <>
          <circle
            className="outcome-motion-orbit outcome-motion-orbit-outer"
            cx="238"
            cy="126"
            r="76"
          />
          <circle
            className="outcome-motion-orbit outcome-motion-orbit-inner"
            cx="238"
            cy="126"
            r="48"
          />
          <path
            className="outcome-motion-draw outcome-motion-star"
            pathLength="1"
            d="m238 85 10.8 21.8 24.1 3.5-17.4 17 4.1 24-21.6-11.4-21.6 11.4 4.1-24-17.4-17 24.1-3.5L238 85Z"
          />
          <g className="outcome-motion-pulse outcome-motion-spark outcome-motion-spark-one">
            <path d="M304 65v18M295 74h18" />
          </g>
          <g className="outcome-motion-pulse outcome-motion-spark outcome-motion-spark-two">
            <path d="M174 174v13M167.5 180.5h13" />
          </g>
        </>
      ) : null}

      {name === "calendar" ? (
        <>
          <path
            className="outcome-motion-draw outcome-motion-wave outcome-motion-wave-one"
            pathLength="1"
            d="M64 120c28-46 57-46 85 0s57 46 85 0 57-46 86 0"
          />
          <path
            className="outcome-motion-dash outcome-motion-wave outcome-motion-wave-two"
            d="M64 160c28-46 57-46 85 0s57 46 85 0 57-46 86 0"
          />
          <circle
            className="outcome-motion-pulse outcome-motion-beat outcome-motion-beat-one"
            cx="107"
            cy="99"
            r="7"
          />
          <circle
            className="outcome-motion-pulse outcome-motion-beat outcome-motion-beat-two"
            cx="192"
            cy="142"
            r="7"
          />
          <circle
            className="outcome-motion-pulse outcome-motion-beat outcome-motion-beat-three"
            cx="278"
            cy="99"
            r="7"
          />
        </>
      ) : null}

      {name === "microphone" ? (
        <>
          <path
            className="outcome-motion-draw outcome-motion-bubble"
            pathLength="1"
            d="M112 76h100c27 0 48 19 48 43s-21 43-48 43h-43l-35 28 8-28h-30c-27 0-48-19-48-43s21-43 48-43Z"
          />
          <path
            className="outcome-motion-ring outcome-motion-ring-one"
            d="M252 94c18 10 28 27 28 48s-10 38-28 48"
          />
          <path
            className="outcome-motion-ring outcome-motion-ring-two"
            d="M275 73c28 16 44 40 44 69s-16 53-44 69"
          />
          <circle
            className="outcome-motion-pulse outcome-motion-voice-dot"
            cx="166"
            cy="119"
            r="8"
          />
        </>
      ) : null}

      {name === "route" ? (
        <>
          <path
            className="outcome-motion-route-shadow"
            d="M55 190c48-86 104 14 154-55s86-72 119-56"
          />
          <path
            className="outcome-motion-dash outcome-motion-route"
            d="M55 190c48-86 104 14 154-55s86-72 119-56"
          />
          <g className="outcome-motion-pulse outcome-motion-checkpoint outcome-motion-checkpoint-one">
            <circle cx="102" cy="150" r="12" />
            <circle cx="102" cy="150" r="4" />
          </g>
          <g className="outcome-motion-pulse outcome-motion-checkpoint outcome-motion-checkpoint-two">
            <circle cx="214" cy="128" r="12" />
            <circle cx="214" cy="128" r="4" />
          </g>
          <g className="outcome-motion-plane">
            <path d="m306 69 39-15-13 40-9-16-17-9Z" />
            <path d="m323 78 22-24-30 19" />
          </g>
        </>
      ) : null}
    </svg>
  );
}
