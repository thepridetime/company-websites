import React from "react";
import logoImg from "../../imports/logo.png";

interface PrideLogoProps {
  className?: string;
}

export function PrideLogo({ className = "h-10 w-10" }: PrideLogoProps) {
  return (
    <img
      src={logoImg}
      alt="The Pride Times logo"
      className={`${className} shrink-0 object-contain`}
    />
  );
}
