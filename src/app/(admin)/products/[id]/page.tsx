import { notFound } from "next/navigation";
import { Pencil, Package, IndianRupee, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
  EntityAvatar,
} from "@/components/shared/entity-detail";
import { StatusBadge, CategoryBadge } from "@/components/shared/page-header";
import { getProductById, formatCurrency, slugify } from "@/lib/data/mock-data";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const stockPercent = Math.round((product.stock / product.maxStock) * 100);
  const initials = product.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6">
      <BackLink href="/products" label="Back to Product Management" />

      <DetailHero
        title={product.name}
        subtitle={`SKU: ${product.sku} · ${product.size}`}
        badge={<><CategoryBadge category={product.category} /> <StatusBadge status={product.status} /></>}
        avatar={<EntityAvatar initials={initials} gradient="bg-gradient-to-br from-blue-500 to-blue-700" />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Product
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Category", value: product.category },
            { label: "Size", value: product.size },
            { label: "Selling Price", value: formatCurrency(product.price) },
            { label: "GST", value: `${product.gst}%` },
            { label: "Stock", value: `${product.stock.toLocaleString()} units` },
            { label: "Max Capacity", value: `${product.maxStock.toLocaleString()} units` },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Current Stock" value={product.stock.toLocaleString()} icon={Package} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Unit Price" value={formatCurrency(product.price)} icon={IndianRupee} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <DetailStat label="Stock Level" value={`${stockPercent}%`} icon={Layers} iconBg="bg-purple-50" iconColor="text-purple-600" href={`/inventory/${slugify(product.name)}`} />
      </div>

      <DetailSection title="Stock Overview">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Warehouse capacity used</span>
            <span className="font-semibold">{stockPercent}%</span>
          </div>
          <Progress value={stockPercent} className="h-2.5" />
          <p className="text-xs text-muted-foreground">
            {product.stock.toLocaleString()} of {product.maxStock.toLocaleString()} units in stock
          </p>
        </div>
      </DetailSection>

      <DetailSection title="Pricing & Tax">
        <InfoGrid
          items={[
            { label: "Base Price", value: formatCurrency(product.price) },
            { label: "GST Rate", value: `${product.gst}%` },
            { label: "Price with GST", value: formatCurrency(Math.round(product.price * (1 + product.gst / 100))) },
            { label: "SKU Code", value: product.sku },
          ]}
        />
      </DetailSection>
    </div>
  );
}
