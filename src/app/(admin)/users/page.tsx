import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader, StatusBadge } from "@/components/shared/page-header";
import { ViewLink } from "@/components/shared/view-link";
import { users } from "@/lib/data/mock-data";

const roleColors: Record<string, string> = {
  "Super Admin": "bg-red-50 text-red-700",
  "Admin Manager": "bg-blue-50 text-blue-700",
  "Production Manager": "bg-purple-50 text-purple-700",
  "Delivery Staff": "bg-cyan-50 text-cyan-700",
  "Sales Staff": "bg-emerald-50 text-emerald-700",
};

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Users & Roles" description="Manage user accounts and role permissions">
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(roleColors).map(([role, color]) => (
          <Card key={role} className="shadow-sm">
            <CardContent className="p-4 text-center">
              <Badge variant="secondary" className={color}>
                {role}
              </Badge>
              <p className="text-2xl font-bold mt-2">
                {users.filter((u) => u.role === role).length}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">User Accounts</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="pl-6 font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={roleColors[user.role]}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={user.status} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <ViewLink href={`/users/${user.id}`} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
