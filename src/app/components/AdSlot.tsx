import { PrideTimesAd } from "./AdSenseSlots";

type SlotType = "top" | "bottom";

export default function AdSlot({ type }: { type: SlotType }) {
  return <PrideTimesAd variant={type === "top" ? "first" : "second"} className="my-6" />;
}
