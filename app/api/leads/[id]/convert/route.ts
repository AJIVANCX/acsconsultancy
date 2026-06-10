import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const lead = await prisma.lead.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!lead) {
      return NextResponse.json({
        success: false,
        message: "Lead not found",
      });
    }

    const client = await prisma.client.create({
      data: {
        name: lead.name,
        mobile: lead.mobile,
        email: lead.email,
        service: lead.service,
        status: "Active",
      },
    });

    await prisma.lead.update({
      where: {
        id: Number(id),
      },
      data: {
        converted: true,
        status: "Converted",
      },
    });

    return NextResponse.json({
      success: true,
      client,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
    });
  }
}