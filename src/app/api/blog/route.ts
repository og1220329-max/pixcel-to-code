export const dynamic = 'force-dynamic';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } }));
}
export async function POST(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await req.json();
  const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return NextResponse.json(await prisma.blogPost.create({ data: { ...data, slug } }));
}
export async function PUT(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, ...d } = await req.json();
  return NextResponse.json(await prisma.blogPost.update({ where: { id }, data: d }));
}
export async function DELETE(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await prisma.blogPost.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
