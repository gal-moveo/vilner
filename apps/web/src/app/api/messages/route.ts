import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_TOKEN || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const res = await fetch(`${STRAPI_URL}/api/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to send message' }, { status: res.status });
    }

    const json = await res.json();

    // Send email notification (don't block the response)
    const contactData = body.data;
    if (contactData) {
      sendContactEmail({
        name: contactData.name || 'Unknown',
        email: contactData.email || '',
        body: contactData.body || '',
      }).catch((err) => console.error('Failed to send contact email:', err));
    }

    return NextResponse.json(json);
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
