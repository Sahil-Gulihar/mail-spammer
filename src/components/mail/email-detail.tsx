"use client";

import { useAtom, useSetAtom } from "jotai";
import { format } from "date-fns";
import DOMPurify from "isomorphic-dompurify";
import { Archive, Trash2, MailOpen, Reply } from "lucide-react";
import { toast } from "sonner";
import { selectedEmailIdAtom, emailsAtom } from "@/store/mail-atoms";
import { useEmailDetail } from "@/hooks/use-email-detail";
import { DeliveryBadge } from "./delivery-badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function EmailDetail() {
  const [selectedId, setSelectedId] = useAtom(selectedEmailIdAtom);
  const setEmails = useSetAtom(emailsAtom);
  const { detail, loading } = useEmailDetail();

  if (!selectedId) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p className="text-sm">Select an email to view</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p className="text-sm">Loading…</p>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p className="text-sm">Email not found</p>
      </div>
    );
  }

  async function handleMarkUnread() {
    if (!detail) return;
    const res = await fetch(`/api/emails/${detail.id}/read`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: false }),
    });
    if (res.ok) {
      setEmails((prev) =>
        prev.map((e) => (e.id === detail.id ? { ...e, isRead: false } : e))
      );
      setSelectedId(null);
      toast.success("Marked as unread");
    }
  }

  const sanitizedHtml = detail.bodyHtml
    ? DOMPurify.sanitize(detail.bodyHtml)
    : null;

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border">
        <Button variant="ghost" size="sm" onClick={() => toast.info("Archive not implemented")}>
          <Archive className="h-4 w-4" />
          <span className="sr-only">Archive</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={() => toast.info("Trash not implemented")}>
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Trash</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={handleMarkUnread}>
          <MailOpen className="h-4 w-4" />
          <span className="sr-only">Mark Unread</span>
        </Button>
        <Button variant="ghost" size="sm" onClick={() => toast.info("Reply not implemented")}>
          <Reply className="h-4 w-4" />
          <span className="sr-only">Reply</span>
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 space-y-4">
          {/* Subject */}
          <h1 className="text-xl font-semibold">{detail.subject}</h1>

          {/* Meta */}
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground w-12">From</span>
              <span>{detail.from}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground w-12">To</span>
              <span>{detail.to.join(", ")}</span>
            </div>
            {detail.cc.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground w-12">Cc</span>
                <span>{detail.cc.join(", ")}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground w-12">Date</span>
              <span>{format(new Date(detail.createdAt), "PPp")}</span>
            </div>
          </div>

          {/* Status row */}
          <div className="flex items-center gap-3">
            <DeliveryBadge status={detail.deliveryStatus} />
            {detail.openCount > 0 && (
              <span className="text-xs text-muted-foreground">
                Opened {detail.openCount}× · First:{" "}
                {format(new Date(detail.openedAt!), "EEE h:mmaaa")}
              </span>
            )}
            {detail.clickCount > 0 && (
              <span className="text-xs text-muted-foreground">
                Clicked {detail.clickCount}×
              </span>
            )}
          </div>

          <Separator />

          {/* Body */}
          {sanitizedHtml ? (
            <div
              className="prose prose-sm max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
          ) : detail.bodyText ? (
            <pre className="whitespace-pre-wrap text-sm font-sans">{detail.bodyText}</pre>
          ) : (
            <p className="text-sm text-muted-foreground italic">No content</p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
