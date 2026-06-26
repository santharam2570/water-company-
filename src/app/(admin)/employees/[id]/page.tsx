import { notFound } from "next/navigation";
import { Pencil, IndianRupee, Building2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
  InfoGrid,
  EntityAvatar,
} from "@/components/shared/entity-detail";
import { StatusBadge } from "@/components/shared/page-header";
import { getEmployeeById, formatCurrency, deliveries } from "@/lib/data/mock-data";

export default async function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const employee = getEmployeeById(id);
  if (!employee) notFound();

  const initials = employee.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const assignedDeliveries = deliveries.filter((d) => d.driver === employee.name);

  return (
    <div className="space-y-6">
      <BackLink href="/employees" label="Back to Employee Management" />

      <DetailHero
        title={employee.name}
        subtitle={`${employee.role} · ${employee.department} Department`}
        badge={<StatusBadge status={employee.status} />}
        avatar={<EntityAvatar initials={initials} gradient="bg-gradient-to-br from-cyan-500 to-cyan-700" />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit Employee
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Phone", value: employee.phone },
            { label: "Department", value: employee.department },
            { label: "Role", value: employee.role },
            { label: "Monthly Salary", value: formatCurrency(employee.salary) },
            { label: "Status", value: <StatusBadge status={employee.status} /> },
            { label: "Employee ID", value: `#EMP-${employee.id}` },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Salary" value={formatCurrency(employee.salary)} icon={IndianRupee} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <DetailStat label="Department" value={employee.department} icon={Building2} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Phone" value={employee.phone.slice(-10)} icon={Phone} iconBg="bg-purple-50" iconColor="text-purple-600" />
      </div>

      {assignedDeliveries.length > 0 && (
        <DetailSection title="Assigned Deliveries">
          <div className="space-y-3">
            {assignedDeliveries.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/20 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{d.customerName}</p>
                  <p className="text-xs text-muted-foreground">{d.items} · {d.vehicle}</p>
                </div>
                <StatusBadge status={d.status} />
              </div>
            ))}
          </div>
        </DetailSection>
      )}
    </div>
  );
}
