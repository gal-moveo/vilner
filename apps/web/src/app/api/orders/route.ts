import { NextRequest, NextResponse } from 'next/server';
import { sendOrderEmail } from '@/lib/email';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.STRAPI_TOKEN || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const res = await fetch(`${STRAPI_URL}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to create order' }, { status: res.status });
    }

    const json = await res.json();

    // Send email notification (don't block the response)
    const orderData = body.data;
    if (orderData) {
      sendOrderEmail({
        customerName: orderData.customerName,
        customerPhone: orderData.customerPhone,
        customerEmail: orderData.customerEmail,
        items: orderData.items || [],
        totalPrice: orderData.totalPrice || 0,
        notes: orderData.notes,
      }).catch((err) => console.error('Failed to send order email:', err));
    }

    return NextResponse.json(json);
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
