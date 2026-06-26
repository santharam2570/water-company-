import { notFound } from "next/navigation";
import { Download, BarChart3, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BackLink,
  DetailHero,
  DetailStat,
  DetailSection,
} from "@/components/shared/entity-detail";
import { getReportBySlug } from "@/lib/data/mock-data";

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const report = getReportBySlug(slug);
  if (!report) notFound();

  return (
    <div className="space-y-6">
      <BackLink href="/reports" label="Back to Reports & Analytics" />

      <DetailHero
        title={report.title}
        subtitle={report.description}
        badge={
          <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 text-xs font-semibold">
            {report.category}
          </span>
        }
        actions={
          <Button size="sm" className="rounded-xl">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Download PDF
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {report.metrics.map((metric, i) => (
          <DetailStat
            key={metric.label}
            label={metric.label}
            value={metric.value}
            icon={[BarChart3, Calendar, Download][i % 3]}
            iconBg={["bg-blue-50", "bg-emerald-50", "bg-purple-50"][i % 3]}
            iconColor={["text-blue-600", "text-emerald-600", "text-purple-600"][i % 3]}
          />
        ))}
      </div>

      <DetailSection title="Report Preview">
        <div className="rounded-xl border border-dashed border-border/60 bg-muted/20 p-8 text-center">
          <BarChart3 className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-sm font-medium text-foreground">Report visualization preview</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
            This report includes detailed breakdowns for {report.category.toLowerCase()} data.
            Connect to live data sources to enable full chart rendering.
          </p>
          <Button className="mt-4 rounded-xl" size="sm">
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Generate Full Report
          </Button>
        </div>
      </DetailSection>

      <DetailSection title="Report Details">
        <div className="grid gap-3 sm:grid-cols-2">
          {report.metrics.map((m) => (
            <div key={m.label} className="flex items-center justify-between rounded-xl border border-border/50 bg-muted/20 px-4 py-3">
              <span className="text-sm text-muted-foreground">{m.label}</span>
              <span className="text-sm font-bold">{m.value}</span>
            </div>
          ))}
        </div>
      </DetailSection>
    </div>
  );
}
