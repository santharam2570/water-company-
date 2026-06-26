import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, Boxes, AlertTriangle, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { getRawMaterialById, suppliers } from "@/lib/data/mock-data";

export default async function RawMaterialDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const material = getRawMaterialById(id);
  if (!material) notFound();

  const stockPercent = Math.round((material.stock / (material.minStock * 5)) * 100);
  const isLow = material.stock <= material.minStock * 1.5;
  const supplier = suppliers.find((s) => s.name === material.supplier);

  return (
    <div className="space-y-6">
      <BackLink href="/raw-materials" label="Back to Raw Materials" />

      <DetailHero
        title={material.name}
        subtitle={`${material.category} · ${material.stock.toLocaleString()} ${material.unit}`}
        badge={
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${isLow ? "bg-orange-50 text-orange-700 border border-orange-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
            {isLow ? "Low Stock" : "In Stock"}
          </span>
        }
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Update Stock
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Category", value: material.category },
            { label: "Current Stock", value: `${material.stock.toLocaleString()} ${material.unit}` },
            { label: "Minimum Stock", value: `${material.minStock.toLocaleString()} ${material.unit}` },
            { label: "Supplier", value: supplier ? <Link href={`/suppliers/${supplier.id}`} className="text-primary hover:underline">{material.supplier}</Link> : material.supplier },
            { label: "Unit", value: material.unit },
            { label: "Material ID", value: `#RM-${material.id}` },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Stock" value={material.stock.toLocaleString()} icon={Boxes} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Min. Required" value={material.minStock.toLocaleString()} icon={AlertTriangle} iconBg="bg-orange-50" iconColor="text-orange-600" />
        <DetailStat label="Supplier" value={material.supplier.split(" ")[0]} icon={Building2} iconBg="bg-purple-50" iconColor="text-purple-600" href={supplier ? `/suppliers/${supplier.id}` : undefined} />
      </div>

      <DetailSection title="Stock Level">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Stock vs minimum threshold</span>
            <span className={`font-semibold ${isLow ? "text-orange-600" : "text-emerald-600"}`}>{stockPercent}%</span>
          </div>
          <Progress value={Math.min(stockPercent, 100)} className="h-2.5" />
        </div>
      </DetailSection>
    </div>
  );
}
