export const dynamic = 'force-dynamic';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(await prisma.fAQ.findMany({ orderBy: { order: "asc" } }));
}
export async function POST(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const d = await req.json();
  const max = await prisma.fAQ.aggregate({ _max: { order: true } });
  return NextResponse.json(await prisma.fAQ.create({ data: { ...d, order: (max._max.order ?? 0) + 1 } }));
}
export async function PUT(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, ...d } = await req.json();
  return NextResponse.json(await prisma.fAQ.update({ where: { id }, data: d }));
}
export async function DELETE(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.fAQ.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
