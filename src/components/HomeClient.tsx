"use client";

import { useState } from "react";
import QuoteCalculator from "@/components/QuoteCalculator";
import TeamNetwork from "@/components/TeamNetwork";
import ContactGateway from "@/components/ContactGateway";

export default function InteractiveLowerFlow() {
  const [prefilledBrief, setPrefilledBrief] = useState<string>("");

  return (
    <>
      <QuoteCalculator onLockEstimate={({ summary }) => setPrefilledBrief(summary)} />
      <TeamNetwork />
      <ContactGateway prefilledBrief={prefilledBrief} />
    </>
  );
}
