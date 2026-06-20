export const dynamic = 'force-dynamic';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const seo = await prisma.sEO.findUnique({ where: { id: "main" } });
  return NextResponse.json(seo || {});
}

export async function PUT(req: Request) {
  const s = await auth(); if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await req.json();
  const seo = await prisma.sEO.upsert({
    where: { id: "main" },
    update: data,
    create: { id: "main", ...data },
  });
  return NextResponse.json(seo);
}
