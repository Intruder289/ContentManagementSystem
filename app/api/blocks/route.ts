import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const documentId = searchParams.get("documentId");

  if (!documentId)
    return NextResponse.json({ error: "Missing documentId" }, { status: 400 });

  const block = await prisma.block.findFirst({
    where: { documentId },
  });

  return NextResponse.json(block || {});
}

export async function POST(req: Request) {
  const { documentId, content } = await req.json();

  const existing = await prisma.block.findFirst({ where: { documentId } });

  let block;
  if (existing) {
    block = await prisma.block.update({
      where: { id: existing.id },
      data: { content },
    });
  } else {
    block = await prisma.block.create({
      data: {
        type: "content",
        content,
        order: 1,
        document: { connect: { id: documentId } },
      },
    });
  }

  return NextResponse.json(block);
}
