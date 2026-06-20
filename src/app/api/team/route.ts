export const dynamic = 'force-dynamic';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(await prisma.teamMember.findMany({ orderBy: { createdAt: "desc" } }));
}
export async function POST(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await prisma.teamMember.create({ data: await req.json() }));
}
export async function PUT(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, ...d } = await req.json();
  return NextResponse.json(await prisma.teamMember.update({ where: { id }, data: d }));
}
export async function DELETE(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.teamMember.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
