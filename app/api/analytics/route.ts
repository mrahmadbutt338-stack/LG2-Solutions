import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const days = parseInt(searchParams.get('days') || '30');
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [
      totalLeads,
      newLeads,
      recentLeads,
      leadsByStatus,
      pageViews,
    ] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: startDate } } }),
      prisma.lead.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
      prisma.lead.groupBy({ by: ['status'], _count: { id: true } }),
      prisma.analytics.findMany({
        where: { date: { gte: startDate } },
        orderBy: { date: 'asc' },
      }),
    ]);

    return NextResponse.json({
      totalLeads,
      newLeads,
      recentLeads,
      leadsByStatus,
      pageViews,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}

// Track page view
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    await prisma.analytics.create({
      data: {
        page: body.page || '/',
        device: body.device,
        country: body.country,
      },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false });
  }
}
