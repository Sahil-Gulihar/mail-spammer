import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { toEmailSummary } from "@/lib/email-helpers";
import { ReadToggleSchema } from "@/types/email";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const parsed = ReadToggleSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { isRead } = parsed.data;

  const email = await prisma.email.update({
    where: { id },
    data: {
      isRead,
      readAt: isRead ? new Date() : null,
    },
  });

  return NextResponse.json(toEmailSummary(email));
}
