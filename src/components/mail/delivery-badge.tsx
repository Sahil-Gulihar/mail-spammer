import { Badge } from "@/components/ui/badge";
import type { DeliveryStatus } from "@/types/email";

interface DeliveryBadgeProps {
  status: DeliveryStatus;
}

const config: Record<DeliveryStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  PENDING: { label: "Pending", variant: "secondary" },
  SENT: { label: "Sent", variant: "outline" },
  DELIVERED: { label: "Delivered", variant: "default" },
  OPENED: { label: "Opened", variant: "default" },
  CLICKED: { label: "Clicked", variant: "default" },
  BOUNCED: { label: "Bounced", variant: "destructive" },
  FAILED: { label: "Failed", variant: "destructive" },
  COMPLAINED: { label: "Complained", variant: "destructive" },
};

export function DeliveryBadge({ status }: DeliveryBadgeProps) {
  const { label, variant } = config[status] ?? config.PENDING;
  return (
    <Badge variant={variant} className="text-xs shrink-0">
      {label}
    </Badge>
  );
}
