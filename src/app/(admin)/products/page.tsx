import { Plus, Pencil, Trash2, Package, ShoppingBag, AlertTriangle, Box } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader, StatusBadge, CategoryBadge } from "@/components/shared/page-header";
import { ViewLink } from "@/components/shared/view-link";
import { products, formatCurrency } from "@/lib/data/mock-data";

export default function ProductsPage() {
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = products.filter((p) => p.status === "Low Stock").length;
  const outOfStock = products.filter((p) => p.status === "Out of Stock").length;

  const categoryCounts = products.reduce<Record<string, number>>(
    (acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Product Management"
        description="Dashboard > Products"
      >
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add New Product
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Products", value: `${products.length} Active Products`, icon: Package, bg: "bg-blue-50", color: "text-blue-600" },
          { label: "Total Stock", value: `${totalStock.toLocaleString()} Units in Stock`, icon: ShoppingBag, bg: "bg-emerald-50", color: "text-emerald-600" },
          { label: "Low Stock Items", value: `${lowStock} Needs Attention`, icon: AlertTriangle, bg: "bg-purple-50", color: "text-purple-600" },
          { label: "Out of Stock Items", value: `${outOfStock} All Good`, icon: Box, bg: "bg-orange-50", color: "text-orange-600" },
        ].map((stat) => (
          <Card key={stat.label} className="shadow-sm">
            <CardContent className="p-5 flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-sm font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`rounded-lg p-2 ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-base font-semibold">Product List</CardTitle>
          <div className="flex items-center gap-2">
            <Select defaultValue="all-categories">
              <SelectTrigger className="w-36 h-8 text-xs">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-categories">All Categories</SelectItem>
                <SelectItem value="bottle">Bottle</SelectItem>
                <SelectItem value="can">Can</SelectItem>
                <SelectItem value="package">Package</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-status">
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="low">Low Stock</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Search products..." className="w-44 h-8 text-xs" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Selling Price (₹)</TableHead>
                <TableHead>GST (%)</TableHead>
                <TableHead>Stock Quantity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                        <Package className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">Mineral Water</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <CategoryBadge category={product.category} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{product.sku}</TableCell>
                  <TableCell>{product.size}</TableCell>
                  <TableCell className="font-medium">₹{product.price.toFixed(2)}</TableCell>
                  <TableCell>{product.gst}%</TableCell>
                  <TableCell>
                    <span className={product.status === "Low Stock" ? "text-orange-600" : "text-emerald-600"}>
                      {product.stock.toLocaleString()} Units
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">
                      ({product.status === "Low Stock" ? "Low Stock" : "In Stock"})
                    </span>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={product.status} />
                  </TableCell>
                  <TableCell className="pr-6 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <ViewLink href={`/products/${product.id}`} />
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">GST / Tax Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GST Rate</span>
              <span className="font-medium">18%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Breakdown</span>
              <span className="font-medium">CGST 9% + SGST 9%</span>
            </div>
            <button className="text-xs text-primary hover:underline mt-2">Manage Tax Settings</button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Low Stock Alert</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium">Custom Package</p>
            <p className="text-xs text-orange-600 mt-1">Only 150 Units left in stock</p>
            <button className="text-xs text-primary hover:underline mt-3">View All Low Stock Items</button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Product Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {Object.entries(categoryCounts).map(([cat, count]) => (
              <div key={cat} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{cat}</span>
                <span className="font-medium">{count}</span>
              </div>
            ))}
            <button className="text-xs text-primary hover:underline mt-2">Manage Categories</button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
