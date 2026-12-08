import { useLocation } from "react-router";
import { PrideTimesAd } from "./AdSenseSlots";

const PAGES = ["/", "/about-us", "/contact", "/privacy", "/terms", "/disclaimer",
  "/cookiepolicy", "/accessibility", "/advertise", "/careers", "/sitemap"];

export default function HomeBanner() {
  const { pathname } = useLocation();
  return PAGES.includes(pathname) ? <PrideTimesAd key={pathname} /> : null;
}
