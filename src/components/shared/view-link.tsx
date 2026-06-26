import Link from "next/link";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ViewLink({ href, label = "View" }: { href: string; label?: string }) {
  return (
    <Button variant="ghost" size="sm" asChild className="rounded-lg text-primary hover:text-primary">
      <Link href={href}>
        <Eye className="h-3.5 w-3.5 mr-1.5" />
        {label}
      </Link>
    </Button>
  );
}
