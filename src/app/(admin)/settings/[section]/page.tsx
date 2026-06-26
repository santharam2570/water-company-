import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BackLink } from "@/components/shared/entity-detail";

const settingsSections: Record<string, { title: string; description: string }> = {
  company: { title: "Company Information", description: "Manage your business profile and branding" },
  tax: { title: "Tax Settings", description: "Configure GST rates and tax breakdown" },
  notifications: { title: "Notifications", description: "Manage alerts and notification preferences" },
  delivery: { title: "Delivery Settings", description: "Configure delivery zones and vehicle fleet" },
};

export default async function SettingsSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const config = settingsSections[section];
  if (!config) notFound();

  return (
    <div className="space-y-6">
      <BackLink href="/settings" label="Back to Settings" />

      <div>
        <h1 className="text-2xl font-bold text-foreground">{config.title}</h1>
        <p className="text-sm text-muted-foreground mt-1">{config.description}</p>
      </div>

      {section === "company" && (
        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Company Profile</CardTitle>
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
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" defaultValue="Industrial Area, Chennai, Tamil Nadu" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gst">GST Number</Label>
              <Input id="gst" defaultValue="33AABCA1234R1Z5" className="rounded-xl" />
            </div>
            <Button className="rounded-xl">Save Changes</Button>
          </CardContent>
        </Card>
      )}

      {section === "tax" && (
        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Tax Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gst-rate">GST Rate (%)</Label>
              <Input id="gst-rate" type="number" defaultValue="18" className="rounded-xl" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cgst">CGST (%)</Label>
                <Input id="cgst" type="number" defaultValue="9" className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sgst">SGST (%)</Label>
                <Input id="sgst" type="number" defaultValue="9" className="rounded-xl" />
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="credit">Default Credit Limit (₹)</Label>
              <Input id="credit" type="number" defaultValue="25000" className="rounded-xl" />
            </div>
            <Button className="rounded-xl">Save Tax Settings</Button>
          </CardContent>
        </Card>
      )}

      {section === "notifications" && (
        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Alert Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {["Low stock alerts", "New order notifications", "Payment received alerts", "Delivery status updates"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/20 px-4 py-3">
                <span className="text-sm font-medium">{item}</span>
                <Button variant="outline" size="sm" className="rounded-lg h-7 text-xs">Enabled</Button>
              </div>
            ))}
            <Button className="rounded-xl mt-2">Save Preferences</Button>
          </CardContent>
        </Card>
      )}

      {section === "delivery" && (
        <Card className="dashboard-card border-0 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Delivery Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="zones">Delivery Zones</Label>
              <Input id="zones" defaultValue="Chennai, Tambaram, Ambattur" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicles">Active Vehicles</Label>
              <Input id="vehicles" defaultValue="4 delivery vans" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cutoff">Order Cut-off Time</Label>
              <Input id="cutoff" defaultValue="6:00 PM" className="rounded-xl" />
            </div>
            <Button className="rounded-xl">Save Delivery Settings</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
