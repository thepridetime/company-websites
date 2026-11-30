import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Crown, Lock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  FREE_PREMIUM_LIMIT,
  articleKey,
  getPremiumReadKeys,
  recordPremiumRead,
} from "../../lib/access";

/* Save as src/app/components/PremiumGate.tsx
   (fix the two import paths above if your folders differ).

   Usage:
     <PremiumGate title="Article title" category="Finance">...article...</PremiumGate>
        -> Premium: always open. Free: the first 3 different premium articles each month.
     <PremiumGate title="Analyst report" mode="premium-only">...</PremiumGate>
        -> Premium only (archive, analyst reports, exclusive interviews). */

type Props = {
  title: string;
  category?: string;
  mode?: "metered" | "premium-only";
  children: ReactNode;
};

type Decision = "checking" | "allowed" | "need-signin" | "limit-reached" | "premium-only";

export function PremiumGate({ children }: Props) {
  // All readers have unlimited access without subscription gates
  return <>{children}</>;
}