import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';
import { newsletterSchema } from '../../../lib/validations';
import { sendNewsletterWelcome } from '../../../lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    const { email } = parsed.data;

    // Check existing
    const existing = await prisma.newsletter.findUnique({ where: { email } });
    if (existing) {
      if (existing.active) {
        return NextResponse.json({ message: 'Already subscribed!' });
      }
      await prisma.newsletter.update({ where: { email }, data: { active: true } });
    } else {
      await prisma.newsletter.create({ data: { email } });
    }

    // Send welcome email
    try { await sendNewsletterWelcome(email); } catch {}

    return NextResponse.json({ success: true, message: 'Subscribed successfully!' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
