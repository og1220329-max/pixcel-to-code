export const dynamic = 'force-dynamic';
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [visitors, projects, messages, services] = await Promise.all([
    prisma.visitorCount.findUnique({ where: { id: "main" } }),
    prisma.project.count(),
    prisma.contactMessage.count(),
    prisma.service.count(),
  ]);

  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  const chartData = [
    { month: "Jan", visitors: 1200, contacts: 45 },
    { month: "Feb", visitors: 1900, contacts: 62 },
    { month: "Mar", visitors: 2800, contacts: 78 },
    { month: "Apr", visitors: 2400, contacts: 55 },
    { month: "May", visitors: 3100, contacts: 89 },
    { month: "Jun", visitors: 3600, contacts: 102 },
  ];

  return NextResponse.json({
    stats: {
      visitors: visitors?.count || 0,
      projects,
      messages,
      services,
    },
    recentMessages,
    chartData,
  });
}
