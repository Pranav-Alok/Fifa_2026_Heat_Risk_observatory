import React from "react";
import { EquidemLogo } from "./EquidemLogo";
import { TissLogo } from "./TissLogo";

interface PartnershipLogosProps {
  className?: string;
  equidemSize?: number;
  tissSize?: number;
}

/**
 * Displays the Equidem logo and the TISS logo side by side in an
 * "Equidem × TISS" partnership format. Each logo is individually
 * hyperlinked to its respective organization's website.
 */
export const PartnershipLogos: React.FC<PartnershipLogosProps> = ({
  className = "",
  equidemSize = 42,
  tissSize = 42,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <EquidemLogo size={equidemSize} />
      <span className="text-sm md:text-base font-extrabold text-slate-400">×</span>
      <TissLogo size={tissSize} />
    </div>
  );
};
