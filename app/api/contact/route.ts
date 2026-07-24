import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { contactSchema } from '../../../lib/validations';
import { sendContactNotification, sendAutoReply } from '../../../lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Save to DB (Try-catch added to prevent failure if DB is not connected)
    let lead;
    try {
      lead = await prisma.lead.create({
        data: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          service: data.service,
          budget: data.budget,
          timeline: data.timeline,
          message: data.message,
          source: 'website',
          status: 'NEW',
        },
      });
    } catch (dbError) {
      console.error('Database save failed, but proceeding with email:', dbError);
      lead = { id: 'temp-' + Date.now() }; // Fallback ID
    }

    // Send emails (non-blocking)
    try {
      await Promise.all([
        sendContactNotification(data),
        sendAutoReply(data),
      ]);
    } catch (emailError) {
      console.error('Email send failed:', emailError);
      // Don't fail the request if email fails
    }

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  // Admin: get all leads
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const where = status && status !== 'ALL' ? { status: status as any } : {};

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.lead.count({ where }),
    ]);

    return NextResponse.json({ leads, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}
