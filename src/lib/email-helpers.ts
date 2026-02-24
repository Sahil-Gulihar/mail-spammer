import type { Email } from "@prisma/client";
import type { EmailDetail, EmailSummary } from "@/types/email";

/** Convert a comma-joined string to an array of trimmed non-empty strings */
export function toArray(value: string | null | undefined): string[] {
  if (!value) return [];
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

/** Convert an array of strings to a comma-joined string (no spaces) */
export function fromArray(values: string[]): string {
  return values.join(",");
}

/** Map a full Prisma Email record to EmailSummary (no body HTML) */
export function toEmailSummary(email: Email): EmailSummary {
  return {
    id: email.id,
    from: email.from,
    to: toArray(email.to),
    cc: toArray(email.cc),
    bcc: toArray(email.bcc),
    subject: email.subject,
    folder: email.folder,
    labels: toArray(email.labels),
    isRead: email.isRead,
    readAt: email.readAt,
    resendEmailId: email.resendEmailId,
    deliveryStatus: email.deliveryStatus as EmailSummary["deliveryStatus"],
    sentAt: email.sentAt,
    deliveredAt: email.deliveredAt,
    openedAt: email.openedAt,
    openCount: email.openCount,
    clickedAt: email.clickedAt,
    clickCount: email.clickCount,
    bouncedAt: email.bouncedAt,
    createdAt: email.createdAt,
    updatedAt: email.updatedAt,
  };
}

/** Map a full Prisma Email record to EmailDetail (includes body HTML) */
export function toEmailDetail(email: Email): EmailDetail {
  return {
    ...toEmailSummary(email),
    bodyHtml: email.bodyHtml,
    bodyText: email.bodyText,
    replyTo: toArray(email.replyTo),
  };
}
