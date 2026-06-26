import { Plus, Truck, MapPin } from "lucide-react";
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
import { deliveries } from "@/lib/data/mock-data";

export default function DeliveryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Delivery Management" description="Schedule deliveries and track drivers">
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Delivery
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        {["Delivered", "In Progress", "Pending"].map((status) => {
          const count = deliveries.filter((d) => d.status === status).length;
          return (
            <Card key={status} className="shadow-sm">
              <CardContent className="p-5 flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-xs text-muted-foreground">{status}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Today&apos;s Deliveries</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Address</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries.map((delivery) => (
                <TableRow key={delivery.id}>
                  <TableCell className="pl-6 font-medium">#{delivery.orderId}</TableCell>
                  <TableCell>{delivery.customerName}</TableCell>
                  <TableCell>
                    <span className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {delivery.address}
                    </span>
                  </TableCell>
                  <TableCell>{delivery.items}</TableCell>
                  <TableCell>{delivery.driver}</TableCell>
                  <TableCell className="font-mono text-xs">{delivery.vehicle}</TableCell>
                  <TableCell>
                    <StatusBadge status={delivery.status} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <ViewLink href={`/delivery/${delivery.id}`} />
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
