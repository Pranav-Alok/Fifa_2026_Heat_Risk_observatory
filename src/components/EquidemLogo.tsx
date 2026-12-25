import React, { useState } from "react";
import equidemLogo from "../../equidem-logo.png";

interface EquidemLogoProps {
  className?: string;
  size?: number;
  href?: string;
}

/**
 * Professional EquidemLogo component that loads the local 'equidem-logo.png'.
 * Includes a premium, high-fidelity inline vector fallback in case the external file hasn't been uploaded yet.
 * The logo is a clickable external link to the Equidem website with a clear hover state.
 */
export const EquidemLogo: React.FC<EquidemLogoProps> = ({
  className = "",
  size = 40,
  href = "https://equidem.org/",
}) => {
  const [loadError, setLoadError] = useState(false);
  const [hovered, setHovered] = useState(false);

  // equidem-logo.png — Equidem icon + wordmark on a white background
  const LOGO_ASPECT_RATIO = 220 / 74;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit the Equidem website (opens in a new tab)"
      title="Visit Equidem website"
      className={`group relative inline-flex items-center justify-center select-none shrink-0 cursor-pointer ${className}`}
      style={
        !loadError
          ? { width: size * LOGO_ASPECT_RATIO, height: size }
          : { width: size, height: size }
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover glow ring — only visible on hover, signals interactivity */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-3px',
          borderRadius: '10px',
          border: '1.5px solid rgba(125, 211, 252, 0.55)',
          boxShadow: '0 0 12px rgba(125, 211, 252, 0.25)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.2s ease',
          pointerEvents: 'none',
        }}
      />

      {!loadError ? (
        // Attempt to load the user's custom PNG on a white background so the wordmark stays legible
        <div
          className="w-full h-full bg-white flex items-center justify-center overflow-hidden px-1.5 py-1"
          style={{
            borderRadius: '7px',
            boxShadow: hovered
              ? '0 4px 18px rgba(0,0,0,0.28)'
              : '0 1px 4px rgba(0,0,0,0.14)',
            transform: hovered ? 'translateY(-1px)' : 'translateY(0)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          <img
            src={equidemLogo}
            alt="Equidem"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
            onError={() => setLoadError(true)}
          />
        </div>
      ) : (
        // Premium 5-hand circular interlocking vector fallback
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10"
          style={{
            transform: hovered ? 'translateY(-1px) scale(1.04)' : 'translateY(0) scale(1)',
            transition: 'transform 0.2s ease',
          }}
        >
          <defs>
            <g id="single-hand-mark">
              {/* Outer Wrist / Palm Solid Backing Welded Shape */}
              <path
                d="M 68.0 55.0 C 64.0 51.5 59.5 48.0 55.0 46.5 C 50.5 45.0 42.0 44.5 39.0 47.0"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Fingers */}
              <path
                d="M 68.0 51.0 A 31.5 31.5 0 0 0 54.0 12.0"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.0"
                strokeLinecap="round"
              />
              <path
                d="M 64.0 47.5 A 26.0 26.0 0 0 0 57.0 18.0"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.0"
                strokeLinecap="round"
              />
              <path
                d="M 59.5 44.0 A 20.5 20.5 0 0 0 57.0 24.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.0"
                strokeLinecap="round"
              />
              <path
                d="M 55.0 40.5 A 15.0 15.0 0 0 0 57.0 30.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.0"
                strokeLinecap="round"
              />
            </g>
          </defs>

          {/* Symmetrical Swirling Rotations (Interlocking Hands) */}
          <g className="text-[#f29200]">
            <use href="#single-hand-mark" transform="rotate(144 40 40)" />
          </g>
          <g className="text-[#e5007d]">
            <use href="#single-hand-mark" transform="rotate(72 40 40)" />
          </g>
          <g className="text-[#183060]">
            <use href="#single-hand-mark" transform="rotate(0 40 40)" />
          </g>
          <g className="text-[#00a2e2]">
            <use href="#single-hand-mark" transform="rotate(288 40 40)" />
          </g>
          <g className="text-[#72b82f]">
            <use href="#single-hand-mark" transform="rotate(216 40 40)" />
          </g>
        </svg>
      )}

      {/* External link indicator — appears on hover, top-right corner of the logo */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-6px',
          right: '-6px',
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          background: 'rgba(14, 30, 70, 0.92)',
          border: '1px solid rgba(125, 211, 252, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'scale(1)' : 'scale(0.6)',
          transition: 'opacity 0.18s ease, transform 0.18s ease',
          pointerEvents: 'none',
          boxShadow: '0 1px 6px rgba(0,0,0,0.4)',
        }}
      >
        {/* Minimal external-link arrow icon */}
        <svg
          width="7"
          height="7"
          viewBox="0 0 8 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block' }}
        >
          <path d="M1.5 6.5L6.5 1.5M6.5 1.5H3M6.5 1.5V5" stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    </a>
  );
};
