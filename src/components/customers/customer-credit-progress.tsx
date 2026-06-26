"use client";

import { Progress } from "@/components/ui/progress";

export function CustomerCreditProgress({
  creditUsedPercent,
}: {
  creditUsedPercent: number;
}) {
  return <Progress value={creditUsedPercent} className="h-2" />;
}
