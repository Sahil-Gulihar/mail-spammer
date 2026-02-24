import { z } from "zod";

export type DeliveryStatus =
  | "PENDING"
  | "SENT"
  | "DELIVERED"
  | "OPENED"
  | "CLICKED"
  | "BOUNCED"
  | "FAILED"
  | "COMPLAINED";

export type Folder = "SENT" | "DRAFT" | "TRASH" | "ARCHIVE";

export interface EmailSummary {
  id: string;
  from: string;
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  folder: string;
  labels: string[];
  isRead: boolean;
  readAt: Date | null;
  resendEmailId: string | null;
  deliveryStatus: DeliveryStatus;
  sentAt: Date | null;
  deliveredAt: Date | null;
  openedAt: Date | null;
  openCount: number;
  clickedAt: Date | null;
  clickCount: number;
  bouncedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmailDetail extends EmailSummary {
  bodyHtml: string | null;
  bodyText: string | null;
  replyTo: string[];
}

export const SendEmailSchema = z.object({
  from: z.string().email(),
  to: z.array(z.string().email()).min(1),
  cc: z.array(z.string().email()).optional(),
  bcc: z.array(z.string().email()).optional(),
  replyTo: z.array(z.string().email()).optional(),
  subject: z.string().min(1),
  html: z.string().optional(),
  text: z.string().optional(),
});

export type SendEmailInput = z.infer<typeof SendEmailSchema>;

export const ReadToggleSchema = z.object({
  isRead: z.boolean(),
});
