"use client";

import { useAtom } from "jotai";
import { format } from "date-fns";
import { selectedEmailIdAtom } from "@/store/mail-atoms";
import { DeliveryBadge } from "./delivery-badge";
import { cn } from "@/lib/utils";
import type { EmailSummary } from "@/types/email";

interface EmailListItemProps {
  email: EmailSummary;
}

export function EmailListItem({ email }: EmailListItemProps) {
  const [selectedId, setSelectedId] = useAtom(selectedEmailIdAtom);
  const isSelected = selectedId === email.id;

  return (
    <button
      onClick={() => setSelectedId(email.id)}
      className={cn(
        "w-full text-left px-4 py-3 border-b border-border hover:bg-accent/50 transition-colors",
        isSelected && "bg-accent"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!email.isRead && (
            <span className="shrink-0 h-2 w-2 rounded-full bg-blue-500" aria-label="Unread" />
          )}
          <span
            className={cn(
              "text-sm truncate",
              !email.isRead ? "font-semibold" : "font-normal text-muted-foreground"
            )}
          >
            {email.to.join(", ")}
          </span>
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          {format(new Date(email.createdAt), "MMM d")}
        </span>
      </div>

      <div className="mt-0.5 flex items-center justify-between gap-2">
        <span
          className={cn(
            "text-sm truncate",
            !email.isRead ? "font-medium" : "text-muted-foreground"
          )}
        >
          {email.subject}
        </span>
        <DeliveryBadge status={email.deliveryStatus} />
      </div>
    </button>
  );
}
