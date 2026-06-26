import { AlertTriangle, Warehouse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { ViewLink } from "@/components/shared/view-link";
import { inventory, products, slugify } from "@/lib/data/mock-data";

export default function InventoryPage() {
  const lowStock = products.filter((p) => p.status === "Low Stock").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory Management"
        description="Monitor finished product and raw material stock levels"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <Warehouse className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{inventory.length}</p>
              <p className="text-xs text-muted-foreground">Product Lines</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Total Remaining Stock</p>
            <p className="text-2xl font-bold mt-1">
              {inventory.reduce((s, i) => s + i.remaining, 0).toLocaleString()} units
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{lowStock}</p>
              <p className="text-xs text-muted-foreground">Low Stock Alerts</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Stock Levels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {inventory.map((item) => (
              <div key={item.product} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.product}</span>
                  <span className="text-muted-foreground">
                    {item.remaining.toLocaleString()} / {item.maxCapacity.toLocaleString()}
                  </span>
                </div>
                <Progress value={(item.remaining / item.maxCapacity) * 100} className="h-2.5" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Stock In/Out Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-6">Product</TableHead>
                  <TableHead>Opening</TableHead>
                  <TableHead>Sold</TableHead>
                  <TableHead>Remaining</TableHead>
                  <TableHead className="pr-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.map((item) => (
                  <TableRow key={item.product}>
                    <TableCell className="pl-6 font-medium">{item.product}</TableCell>
                    <TableCell>{item.openingStock.toLocaleString()}</TableCell>
                    <TableCell className="text-red-600">{item.sold.toLocaleString()}</TableCell>
                    <TableCell className="font-medium text-emerald-600">
                      {item.remaining.toLocaleString()}
                    </TableCell>
                    <TableCell className="pr-6 text-right">
                      <ViewLink href={`/inventory/${slugify(item.product)}`} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
