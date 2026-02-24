import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import resend from "@/lib/resend";
import { fromArray, toEmailSummary } from "@/lib/email-helpers";
import { SendEmailSchema } from "@/types/email";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const folder = searchParams.get("folder") ?? "SENT";
  const isReadParam = searchParams.get("isRead");
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.min(100, parseInt(searchParams.get("limit") ?? "50", 10));
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = { folder };
  if (isReadParam !== null) {
    where.isRead = isReadParam === "true";
  }

  const [emails, total] = await prisma.$transaction([
    prisma.email.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.email.count({ where }),
  ]);

  return NextResponse.json({
    emails: emails.map(toEmailSummary),
    total,
    page,
    limit,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = SendEmailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { from, to, cc, bcc, replyTo, subject, html, text } = parsed.data;

  const email = await prisma.email.create({
    data: {
      from,
      to: fromArray(to),
      cc: cc ? fromArray(cc) : null,
      bcc: bcc ? fromArray(bcc) : null,
      replyTo: replyTo ? fromArray(replyTo) : null,
      subject,
      bodyHtml: html ?? null,
      bodyText: text ?? null,
      folder: "SENT",
      deliveryStatus: "PENDING",
    },
  });

  try {
    const sendPayload: Parameters<typeof resend.emails.send>[0] = {
      from,
      to,
      subject,
      ...(cc && { cc }),
      ...(bcc && { bcc }),
      ...(replyTo && { replyTo }),
      ...(html ? { html } : text ? { text } : { text: "" }),
    };
    const result = await resend.emails.send(sendPayload);

    if (result.error) {
      await prisma.email.update({
        where: { id: email.id },
        data: { deliveryStatus: "FAILED" },
      });
      return NextResponse.json(
        { error: result.error.message },
        { status: 502 }
      );
    }

    const updated = await prisma.email.update({
      where: { id: email.id },
      data: {
        resendEmailId: result.data?.id ?? null,
        deliveryStatus: "SENT",
        sentAt: new Date(),
      },
    });

    return NextResponse.json(toEmailSummary(updated), { status: 201 });
  } catch (err) {
    await prisma.email.update({
      where: { id: email.id },
      data: { deliveryStatus: "FAILED" },
    });
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
