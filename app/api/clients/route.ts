import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const clients = await prisma.client.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return NextResponse.json({
    success: true,
    count: clients.length,
    data: clients,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const client = await prisma.client.create({
      data: {
        name: body.name,
        mobile: body.mobile,
        email: body.email,
        service: body.service,
        status: body.status || "Active",
      },
    });

    return NextResponse.json({
      success: true,
      data: client,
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