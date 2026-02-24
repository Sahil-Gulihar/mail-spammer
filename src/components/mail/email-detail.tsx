"use client";

import { useAtom, useSetAtom } from "jotai";
import { format } from "date-fns";
import DOMPurify from "isomorphic-dompurify";
import {
  Archive,
  ArchiveX,
  Clock,
  Forward,
  MoreVertical,
  Reply,
  ReplyAll,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { selectedEmailIdAtom, emailsAtom } from "@/store/mail-atoms";
import { useEmailDetail } from "@/hooks/use-email-detail";
import { DeliveryBadge } from "./delivery-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function EmailDetail() {
  const [selectedId, setSelectedId] = useAtom(selectedEmailIdAtom);
  const setEmails = useSetAtom(emailsAtom);
  const { detail, loading } = useEmailDetail();

  if (!selectedId) {
    return (
      <div className="flex h-full flex-col">
        <div className="p-8 text-center text-muted-foreground">
          No message selected
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex h-full flex-col">
        <div className="p-8 text-center text-muted-foreground">Loading…</div>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex h-full flex-col">
        <div className="p-8 text-center text-muted-foreground">
          Email not found
        </div>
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

  const initials = detail.from
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex items-center p-2">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Archive className="h-4 w-4" />
                <span className="sr-only">Archive</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Archive</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <ArchiveX className="h-4 w-4" />
                <span className="sr-only">Move to junk</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Move to junk</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Move to trash</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Move to trash</TooltipContent>
          </Tooltip>
          <Separator orientation="vertical" className="mx-1 h-6" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Clock className="h-4 w-4" />
                <span className="sr-only">Snooze</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Snooze</TooltipContent>
          </Tooltip>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Reply className="h-4 w-4" />
                <span className="sr-only">Reply</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reply</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <ReplyAll className="h-4 w-4" />
                <span className="sr-only">Reply all</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Reply all</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Forward className="h-4 w-4" />
                <span className="sr-only">Forward</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Forward</TooltipContent>
          </Tooltip>
        </div>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">More</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleMarkUnread}>
              Mark as unread
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Separator />

      {/* Content */}
      <div className="flex flex-1 flex-col overflow-auto">
        {/* Header */}
        <div className="flex items-start p-4">
          <div className="flex items-start gap-4 text-sm">
            <Avatar>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <div className="font-semibold">{detail.from}</div>
              <div className="line-clamp-1 text-xs">{detail.subject}</div>
              <div className="line-clamp-1 text-xs">
                <span className="font-medium">To:</span>{" "}
                {detail.to.join(", ")}
              </div>
            </div>
          </div>
          <div className="ml-auto flex flex-col items-end gap-1">
            <div className="text-xs text-muted-foreground">
              {format(new Date(detail.createdAt), "PPpp")}
            </div>
            <DeliveryBadge status={detail.deliveryStatus} />
            {detail.openCount > 0 && (
              <span className="text-xs text-muted-foreground">
                Opened {detail.openCount}× · First:{" "}
                {format(new Date(detail.openedAt!), "EEE h:mmaaa")}
              </span>
            )}
          </div>
        </div>
        <Separator />

        {/* Body */}
        <div className="flex-1 whitespace-pre-wrap p-4 text-sm">
          {sanitizedHtml ? (
            <div
              className="text-sm [&_a]:text-blue-600 [&_a]:underline [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
          ) : detail.bodyText ? (
            detail.bodyText
          ) : (
            <span className="text-muted-foreground italic">No content</span>
          )}
        </div>
      </div>
    </div>
  );
}
