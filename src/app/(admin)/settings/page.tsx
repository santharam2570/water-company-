import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Building2, Receipt, Bell, Truck, ArrowRight } from "lucide-react";

const sections = [
  { slug: "company", title: "Company Information", description: "Business profile and branding", icon: Building2, color: "text-blue-600", bg: "bg-blue-50" },
  { slug: "tax", title: "Tax Settings", description: "GST rates and tax breakdown", icon: Receipt, color: "text-emerald-600", bg: "bg-emerald-50" },
  { slug: "notifications", title: "Notifications", description: "Alerts and preferences", icon: Bell, color: "text-purple-600", bg: "bg-purple-50" },
  { slug: "delivery", title: "Delivery Settings", description: "Zones, fleet, and cut-off times", icon: Truck, color: "text-orange-600", bg: "bg-orange-50" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure your Aiyra Aqua system</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.slug}
            href={`/settings/${section.slug}`}
            className="dashboard-card p-5 group flex items-center gap-4"
          >
            <div className={`rounded-xl p-3 shrink-0 ${section.bg}`}>
              <section.icon className={`h-5 w-5 ${section.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm group-hover:text-primary transition-colors">{section.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{section.description}</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Quick Edit — Company</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input id="company" defaultValue="Aiyra Aqua" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tagline">Tagline</Label>
              <Input id="tagline" defaultValue="Natural Purity, Trusted Quality" className="rounded-xl" />
            </div>
            <Button className="rounded-xl" asChild>
              <Link href="/settings/company">Full Company Settings</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Quick Edit — Tax</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gst-rate">GST Rate (%)</Label>
              <Input id="gst-rate" type="number" defaultValue="18" className="rounded-xl" />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="credit">Default Credit Limit (₹)</Label>
              <Input id="credit" type="number" defaultValue="25000" className="rounded-xl" />
            </div>
            <Button className="rounded-xl" asChild>
              <Link href="/settings/tax">Full Tax Settings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
