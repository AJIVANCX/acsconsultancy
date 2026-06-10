import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const totalLeads = await prisma.lead.count();

    const totalClients = await prisma.client.count();

    const activeCases = await prisma.client.count({
      where: {
        status: "Active",
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        totalLeads,
        totalClients,
        activeCases,
        revenue: 0,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}