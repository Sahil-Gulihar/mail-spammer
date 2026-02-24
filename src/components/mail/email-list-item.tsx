"use client";

import { useAtom } from "jotai";
import { formatDistanceToNow } from "date-fns";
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
        "flex flex-col items-start gap-2 rounded-lg border p-3 text-left text-sm transition-all hover:bg-accent",
        isSelected && "bg-muted"
      )}
    >
      <div className="flex w-full flex-col gap-1">
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            <div className={cn("font-semibold", !email.isRead && "font-bold")}>
              {email.to.join(", ")}
            </div>
            {!email.isRead && (
              <span className="flex h-2 w-2 rounded-full bg-blue-600" />
            )}
          </div>
          <div
            className={cn(
              "ml-auto text-xs",
              isSelected ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {formatDistanceToNow(new Date(email.createdAt), { addSuffix: true })}
          </div>
        </div>
        <div className="text-xs font-medium">{email.subject}</div>
      </div>
      <div className="flex items-center gap-2">
        <DeliveryBadge status={email.deliveryStatus} />
      </div>
    </button>
  );
}
