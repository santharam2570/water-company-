import { Plus } from "lucide-react";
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
import { PageHeader } from "@/components/shared/page-header";
import { ViewLink } from "@/components/shared/view-link";
import { rawMaterials } from "@/lib/data/mock-data";

export default function RawMaterialsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Raw Materials" description="Manage bottles, caps, labels, and packaging">
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Material
        </Button>
      </PageHeader>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Raw Material Inventory</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Material</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Min Stock</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rawMaterials.map((material) => (
                <TableRow key={material.id}>
                  <TableCell className="pl-6 font-medium">{material.name}</TableCell>
                  <TableCell className="text-muted-foreground">{material.category}</TableCell>
                  <TableCell className={material.stock < material.minStock * 1.5 ? "text-orange-600 font-medium" : ""}>
                    {material.stock.toLocaleString()}
                  </TableCell>
                  <TableCell>{material.unit}</TableCell>
                  <TableCell>{material.minStock.toLocaleString()}</TableCell>
                  <TableCell>{material.supplier}</TableCell>
                  <TableCell className="pr-6 text-right">
                    <ViewLink href={`/raw-materials/${material.id}`} />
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
