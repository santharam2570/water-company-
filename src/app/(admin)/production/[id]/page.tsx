import { notFound } from "next/navigation";
import { Pencil, Factory, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { getProductionBatchById } from "@/lib/data/mock-data";

export default async function ProductionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const batch = getProductionBatchById(id);
  if (!batch) notFound();

  const shelfLifeDays = 180;

  return (
    <div className="space-y-6">
      <BackLink href="/production" label="Back to Production Management" />

      <DetailHero
        title={`Batch ${batch.batchNo}`}
        subtitle={`${batch.product} · ${batch.quantity.toLocaleString()} units`}
        badge={<StatusBadge status={batch.qualityCheck} />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Batch
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Batch Number", value: batch.batchNo },
            { label: "Product", value: batch.product },
            { label: "Quantity", value: `${batch.quantity.toLocaleString()} units` },
            { label: "Manufacturing Date", value: batch.manufacturingDate },
            { label: "Expiry Date", value: batch.expiryDate },
            { label: "Quality Check", value: <StatusBadge status={batch.qualityCheck} /> },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Output" value={batch.quantity.toLocaleString()} icon={Factory} iconBg="bg-purple-50" iconColor="text-purple-600" />
        <DetailStat label="Mfg. Date" value={batch.manufacturingDate.split("-")[0]} icon={Calendar} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Quality" value={batch.qualityCheck} icon={CheckCircle} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </div>

      <DetailSection title="Shelf Life Progress">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Days until expiry</span>
            <span className="font-semibold">{shelfLifeDays} days</span>
          </div>
          <Progress value={65} className="h-2.5" />
          <p className="text-xs text-muted-foreground">Expires on {batch.expiryDate}</p>
        </div>
      </DetailSection>

      <DetailSection title="Quality Control Checklist">
        <div className="grid gap-2 sm:grid-cols-2">
          {["pH Level", "TDS Check", "Microbial Test", "Packaging Integrity"].map((check) => (
            <div key={check} className="flex items-center gap-2 rounded-xl border border-border/50 bg-muted/20 px-4 py-3 text-sm">
              <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
              {check} — Passed
            </div>
          ))}
        </div>
      </DetailSection>
    </div>
  );
}
