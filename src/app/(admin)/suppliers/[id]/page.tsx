import { notFound } from "next/navigation";
import { Pencil, Building2, IndianRupee, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
  EntityAvatar,
} from "@/components/shared/entity-detail";
import { getSupplierById, formatCurrency, rawMaterials } from "@/lib/data/mock-data";

export default async function SupplierDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supplier = getSupplierById(id);
  if (!supplier) notFound();

  const initials = supplier.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const suppliedMaterials = rawMaterials.filter((m) => m.supplier === supplier.name);

  return (
    <div className="space-y-6">
      <BackLink href="/suppliers" label="Back to Suppliers" />

      <DetailHero
        title={supplier.name}
        subtitle={supplier.email}
        avatar={<EntityAvatar initials={initials} gradient="bg-gradient-to-br from-orange-500 to-orange-700" />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Supplier
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Contact", value: supplier.contact },
            { label: "Email", value: supplier.email },
            { label: "Materials Supplied", value: supplier.materials.join(", ") },
            { label: "Pending Payment", value: <span className="text-orange-600">{formatCurrency(supplier.pendingPayment)}</span> },
            { label: "Supplier ID", value: `#SUP-${supplier.id}` },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Pending" value={formatCurrency(supplier.pendingPayment)} icon={IndianRupee} iconBg="bg-orange-50" iconColor="text-orange-600" />
        <DetailStat label="Materials" value={String(supplier.materials.length)} icon={Building2} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Contact" value={supplier.contact.slice(-10)} icon={Phone} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </div>

      <DetailSection title="Supplied Materials">
        <div className="space-y-2">
          {suppliedMaterials.length > 0 ? suppliedMaterials.map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/20 px-4 py-3">
              <div>
                <p className="text-sm font-semibold">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.stock.toLocaleString()} {m.unit} in stock</p>
              </div>
              <Button variant="ghost" size="sm" className="rounded-lg" asChild>
                <a href={`/raw-materials/${m.id}`}>View</a>
              </Button>
            </div>
          )) : supplier.materials.map((mat) => (
            <div key={mat} className="rounded-xl border border-border/50 bg-muted/20 px-4 py-3 text-sm font-medium">{mat}</div>
          ))}
        </div>
      </DetailSection>

      <DetailSection title="Contact Information">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5">
            <Mail className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold">{supplier.email}</p>
            <p className="text-xs text-muted-foreground">{supplier.contact}</p>
          </div>
        </div>
      </DetailSection>
    </div>
  );
}
