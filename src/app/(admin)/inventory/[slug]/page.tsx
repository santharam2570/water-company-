import Link from "next/link";
import { notFound } from "next/navigation";
import { Warehouse, TrendingDown, Package, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
} from "@/components/shared/entity-detail";
import { getInventoryBySlug, getProductForInventory } from "@/lib/data/mock-data";

export default async function InventoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getInventoryBySlug(slug);
  if (!item) notFound();

  const product = getProductForInventory(item);
  const stockPercent = Math.round((item.remaining / item.maxCapacity) * 100);
  const soldPercent = Math.round((item.sold / item.openingStock) * 100);

  return (
    <div className="space-y-6">
      <BackLink href="/inventory" label="Back to Inventory Management" />

      <DetailHero
        title={item.product}
        subtitle={`${item.remaining.toLocaleString()} units remaining of ${item.maxCapacity.toLocaleString()} capacity`}
        badge={
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${stockPercent < 30 ? "bg-orange-50 text-orange-700 border border-orange-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
            {stockPercent < 30 ? "Low Stock" : "Healthy Stock"}
          </span>
        }
      >
        <InfoGrid
          items={[
            { label: "Opening Stock", value: item.openingStock.toLocaleString() },
            { label: "Sold", value: item.sold.toLocaleString() },
            { label: "Remaining", value: item.remaining.toLocaleString() },
            { label: "Max Capacity", value: item.maxCapacity.toLocaleString() },
            { label: "Utilization", value: `${stockPercent}%` },
            { label: "Linked Product", value: product ? <Link href={`/products/${product.id}`} className="text-primary hover:underline">{product.name}</Link> : "—" },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Remaining" value={item.remaining.toLocaleString()} icon={Warehouse} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Sold" value={item.sold.toLocaleString()} icon={TrendingDown} iconBg="bg-orange-50" iconColor="text-orange-600" />
        <DetailStat label="Capacity" value={`${stockPercent}%`} icon={Package} iconBg="bg-emerald-50" iconColor="text-emerald-600" href={product ? `/products/${product.id}` : undefined} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <DetailSection title="Stock Level">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Warehouse utilization</span>
              <span className="font-semibold">{stockPercent}%</span>
            </div>
            <Progress value={stockPercent} className="h-2.5" />
          </div>
        </DetailSection>

        <DetailSection title="Sales Movement">
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Sold from opening stock</span>
              <span className="font-semibold">{soldPercent}%</span>
            </div>
            <Progress value={soldPercent} className="h-2.5" />
          </div>
        </DetailSection>
      </div>

      {product && (
        <DetailSection title="Product Link">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl" asChild>
              <Link href={`/products/${product.id}`}>
                View Product <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
              </Link>
            </Button>
          </div>
        </DetailSection>
      )}
    </div>
  );
}
