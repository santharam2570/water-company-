import { Plus, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { subscriptions, formatCurrency } from "@/lib/data/mock-data";

export default function SubscriptionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        description="Manage daily, weekly, and monthly water supply plans"
      >
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Subscription
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="rounded-lg bg-cyan-50 p-2">
              <RefreshCw className="h-5 w-5 text-cyan-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{subscriptions.length}</p>
              <p className="text-xs text-muted-foreground">Active Subscriptions</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Monthly Revenue</p>
            <p className="text-2xl font-bold mt-1">
              {formatCurrency(subscriptions.reduce((s, sub) => s + sub.amount, 0))}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">20L Can Subscriptions</p>
            <p className="text-2xl font-bold mt-1">
              {subscriptions.filter((s) => s.product === "20L Can").length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Subscription Plans</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Next Delivery</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell className="pl-6 font-medium">{sub.id}</TableCell>
                  <TableCell>{sub.customerName}</TableCell>
                  <TableCell>{sub.product}</TableCell>
                  <TableCell>{sub.quantity}/day</TableCell>
                  <TableCell>{sub.frequency}</TableCell>
                  <TableCell className="font-medium">{formatCurrency(sub.amount)}</TableCell>
                  <TableCell className="text-muted-foreground">{sub.nextDelivery}</TableCell>
                  <TableCell>
                    <StatusBadge status={sub.status} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <ViewLink href={`/subscriptions/${sub.id}`} />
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
