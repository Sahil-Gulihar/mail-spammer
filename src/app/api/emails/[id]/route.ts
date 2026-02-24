import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { toEmailDetail } from "@/lib/email-helpers";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const email = await prisma.email.update({
      where: { id },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
    return NextResponse.json(toEmailDetail(email));
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
