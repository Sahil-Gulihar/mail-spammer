import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyWebhookSignature } from "@/lib/webhook-verify";

export async function POST(req: NextRequest) {
  // Must read raw body first — calling req.json() first would break svix verification
  const rawBody = await req.text();

  try {
    await verifyWebhookSignature(rawBody, req.headers);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody) as {
    type: string;
    data: {
      email_id?: string;
      [key: string]: unknown;
    };
  };

  const resendEmailId = event.data?.email_id;
  if (!resendEmailId) {
    return NextResponse.json({ received: true });
  }

  const existing = await prisma.email.findUnique({
    where: { resendEmailId },
  });

  // If not found, return 200 to prevent infinite retries
  if (!existing) {
    return NextResponse.json({ received: true });
  }

  const now = new Date();

  switch (event.type) {
    case "email.sent":
      await prisma.email.update({
        where: { resendEmailId },
        data: { deliveryStatus: "SENT", sentAt: now },
      });
      break;

    case "email.delivered":
      await prisma.email.update({
        where: { resendEmailId },
        data: { deliveryStatus: "DELIVERED", deliveredAt: now },
      });
      break;

    case "email.opened":
      await prisma.email.update({
        where: { resendEmailId },
        data: {
          deliveryStatus: "OPENED",
          openedAt: existing.openedAt ?? now,
          openCount: { increment: 1 },
        },
      });
      break;

    case "email.clicked":
      await prisma.email.update({
        where: { resendEmailId },
        data: {
          deliveryStatus: "CLICKED",
          clickedAt: existing.clickedAt ?? now,
          clickCount: { increment: 1 },
        },
      });
      break;

    case "email.bounced":
      await prisma.email.update({
        where: { resendEmailId },
        data: { deliveryStatus: "BOUNCED", bouncedAt: now },
      });
      break;

    case "email.delivery_delayed":
    case "email.failed":
      await prisma.email.update({
        where: { resendEmailId },
        data: { deliveryStatus: "FAILED" },
      });
      break;

    case "email.complained":
      await prisma.email.update({
        where: { resendEmailId },
        data: { deliveryStatus: "COMPLAINED" },
      });
      break;
  }

  return NextResponse.json({ received: true });
}
