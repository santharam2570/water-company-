import { Plus, Factory } from "lucide-react";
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
import { productionBatches } from "@/lib/data/mock-data";

export default function ProductionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Production Management"
        description="Track manufacturing batches and quality checks"
      >
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Batch
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="rounded-lg bg-purple-50 p-2">
              <Factory className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{productionBatches.length}</p>
              <p className="text-xs text-muted-foreground">Active Batches</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Total Production (This Week)</p>
            <p className="text-2xl font-bold mt-1">
              {productionBatches.reduce((s, b) => s + b.quantity, 0).toLocaleString()} units
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Quality Checks Passed</p>
            <p className="text-2xl font-bold mt-1 text-emerald-600">
              {productionBatches.filter((b) => b.qualityCheck === "Passed").length}/{productionBatches.length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Production Batches</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Batch No</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Production Qty</TableHead>
                <TableHead>Manufacturing Date</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Quality Check</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productionBatches.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell className="pl-6 font-medium font-mono">{batch.batchNo}</TableCell>
                  <TableCell>{batch.product}</TableCell>
                  <TableCell>{batch.quantity.toLocaleString()}</TableCell>
                  <TableCell className="text-muted-foreground">{batch.manufacturingDate}</TableCell>
                  <TableCell className="text-muted-foreground">{batch.expiryDate}</TableCell>
                  <TableCell>
                    <StatusBadge status={batch.qualityCheck} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <ViewLink href={`/production/${batch.id}`} />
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
