import { PrideTimesAd } from "../AdSenseSlots";

export interface AdvertisementSlotProps {
  className?: string;
  slot?: string;
  format?: string;
  layout?: string;
  variant?: "first" | "second" | "third" | "fourth" | "fifth";
}

export function AdvertisementSlot({
  className = "",
  variant = "second",
}: AdvertisementSlotProps) {
  return (
    <div className={`w-full ${className}`}>
      <PrideTimesAd variant={variant} />
    </div>
  );
}

export default AdvertisementSlot;
