import type { Metadata } from "next";
import { LtShell } from "@/components/features/level-test/lt-shell";

export const metadata: Metadata = {
  title: "Free Level Test | Find Your English Level | Bridgeway",
  description:
    "Take the free Bridgeway level test in 5–10 minutes. Get a CEFR-based estimate and a recommended next step before you choose a course.",
};

export default function LevelTestPage() {
  return <LtShell />;
}
