import React, { useState } from "react";
import tissLogo from "../assets/tiss-logo.png";

interface TissLogoProps {
  className?: string;
  size?: number;
}

/**
 * TISS logo component that loads 'src/assets/tiss-logo.png' (white background)
 * and links to the TISS website.
 */
export const TissLogo: React.FC<TissLogoProps> = ({
  className = "",
  size = 40,
}) => {
  const [loadError, setLoadError] = useState(false);

  // tiss-logo.png — TISS crest on a white background
  const LOGO_ASPECT_RATIO = 79 / 84;

  return (
    <a
      href="https://tiss.ac.in/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit TISS website"
      className={`relative inline-flex items-center justify-center select-none shrink-0 transition-all duration-300 hover:scale-[1.02] hover:opacity-90 cursor-pointer ${className}`}
      style={{ width: size * LOGO_ASPECT_RATIO, height: size }}
    >
      {!loadError ? (
        <div className="w-full h-full bg-white rounded-md ring-1 ring-slate-200 shadow-xs flex items-center justify-center overflow-hidden px-1 py-1">
          <img
            src={tissLogo}
            alt="TISS Logo"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
            onError={() => setLoadError(true)}
          />
        </div>
      ) : (
        <div className="w-full h-full bg-white rounded-md ring-1 ring-slate-200 shadow-xs flex items-center justify-center">
          <span className="text-[10px] font-extrabold text-green-800">TISS</span>
        </div>
      )}
    </a>
  );
};
