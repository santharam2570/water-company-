import { notFound } from "next/navigation";
import { Pencil, Shield, Mail, User } from "lucide-react";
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
import { getUserById } from "@/lib/data/mock-data";

const rolePermissions: Record<string, string[]> = {
  "Super Admin": ["Full system access", "User management", "Financial reports", "Settings"],
  "Admin Manager": ["Order management", "Customer management", "Reports", "Inventory"],
  "Production Manager": ["Production batches", "Quality control", "Raw materials", "Inventory"],
  "Delivery Staff": ["Delivery updates", "Route management", "Order status"],
  "Sales Staff": ["Customer orders", "Subscriptions", "Payments"],
};

export default async function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = getUserById(id);
  if (!user) notFound();

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const permissions = rolePermissions[user.role] ?? [];

  return (
    <div className="space-y-6">
      <BackLink href="/users" label="Back to User Management" />

      <DetailHero
        title={user.name}
        subtitle={user.email}
        badge={<StatusBadge status={user.status} />}
        avatar={<EntityAvatar initials={initials} gradient="bg-gradient-to-br from-indigo-500 to-indigo-700" />}
        actions={
          <Button size="sm" className="rounded-xl">
            <Pencil className="h-3.5 w-3.5 mr-1.5" />
            Edit User
          </Button>
        }
      >
        <InfoGrid
          items={[
            { label: "Email", value: user.email },
            { label: "Role", value: user.role },
            { label: "Status", value: <StatusBadge status={user.status} /> },
            { label: "User ID", value: `#USR-${user.id}` },
          ]}
        />
      </DetailHero>

      <div className="grid gap-4 sm:grid-cols-3">
        <DetailStat label="Role" value={user.role} icon={Shield} iconBg="bg-purple-50" iconColor="text-purple-600" />
        <DetailStat label="Email" value={user.email.split("@")[0]} icon={Mail} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <DetailStat label="Status" value={user.status} icon={User} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
      </div>

      <DetailSection title="Role Permissions">
        <ul className="space-y-2">
          {permissions.map((perm) => (
            <li key={perm} className="flex items-center gap-2 text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              {perm}
            </li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection title="Account Actions">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="rounded-xl">Reset Password</Button>
          <Button variant="outline" size="sm" className="rounded-xl">Change Role</Button>
          {user.status === "Active" ? (
            <Button variant="outline" size="sm" className="rounded-xl text-red-600 hover:text-red-600">Deactivate</Button>
          ) : (
            <Button variant="outline" size="sm" className="rounded-xl text-emerald-600">Activate</Button>
          )}
        </div>
      </DetailSection>
    </div>
  );
}
