import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const client = await prisma.client.findUnique({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    success: true,
    data: client,
  });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  const client = await prisma.client.update({
    where: {
      id: Number(id),
    },
    data: body,
  });

  return NextResponse.json({
    success: true,
    data: client,
  });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.client.delete({
    where: {
      id: Number(id),
    },
  });

  return NextResponse.json({
    success: true,
    message: "Client deleted successfully",
  });
}