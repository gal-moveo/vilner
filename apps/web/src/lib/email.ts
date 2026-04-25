import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // Gmail App Password
  },
});

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || '';
const FROM_EMAIL = process.env.SMTP_USER || '';

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

interface OrderData {
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  items: OrderItem[];
  totalPrice: number;
  notes?: string;
}

interface ContactData {
  name: string;
  email: string;
  body: string;
}

export async function sendOrderEmail(order: OrderData) {
  if (!NOTIFY_EMAIL || !FROM_EMAIL) {
    console.warn('Email not configured — skipping order notification');
    return;
  }

  const itemRows = order.items
    .map(
      (item) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;">${item.name}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:center;">${item.quantity}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;text-align:right;">₪${item.price}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#333;">
      <div style="background:#000;padding:20px;text-align:center;">
        <h1 style="color:#fff;margin:0;font-size:22px;letter-spacing:2px;">VILNÉR</h1>
      </div>
      <div style="padding:24px;">
        <h2 style="font-size:18px;margin-top:0;">🛒 New Order Received</h2>

        <div style="background:#f9f9f9;padding:16px;border-radius:6px;margin-bottom:20px;">
          <p style="margin:4px 0;"><strong>Name:</strong> ${order.customerName || '—'}</p>
          <p style="margin:4px 0;"><strong>Phone:</strong> ${order.customerPhone || '—'}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${order.customerEmail || '—'}</p>
        </div>

        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <thead>
            <tr style="background:#f3f3f3;">
              <th style="padding:8px 12px;text-align:left;">Product</th>
              <th style="padding:8px 12px;text-align:center;">Qty</th>
              <th style="padding:8px 12px;text-align:right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemRows}
          </tbody>
        </table>

        <div style="text-align:right;font-size:18px;font-weight:bold;padding:12px 0;border-top:2px solid #000;">
          Total: ₪${order.totalPrice}
        </div>

        ${order.notes ? `<div style="background:#fffde7;padding:12px;border-radius:6px;margin-top:12px;"><strong>Notes:</strong> ${order.notes}</div>` : ''}
      </div>
      <div style="background:#f5f5f5;padding:12px;text-align:center;font-size:12px;color:#999;">
        This is an automated notification from your VILNÉR website.
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"VILNÉR Shop" <${FROM_EMAIL}>`,
    to: NOTIFY_EMAIL,
    subject: `🛒 New Order — ₪${order.totalPrice} from ${order.customerName || 'Unknown'}`,
    html,
  });
}

export async function sendContactEmail(contact: ContactData) {
  if (!NOTIFY_EMAIL || !FROM_EMAIL) {
    console.warn('Email not configured — skipping contact notification');
    return;
  }

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#333;">
      <div style="background:#000;padding:20px;text-align:center;">
        <h1 style="color:#fff;margin:0;font-size:22px;letter-spacing:2px;">VILNÉR</h1>
      </div>
      <div style="padding:24px;">
        <h2 style="font-size:18px;margin-top:0;">✉️ New Contact Message</h2>

        <div style="background:#f9f9f9;padding:16px;border-radius:6px;margin-bottom:20px;">
          <p style="margin:4px 0;"><strong>Name:</strong> ${contact.name}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${contact.email}</p>
        </div>

        <div style="background:#fff;border:1px solid #eee;padding:16px;border-radius:6px;white-space:pre-wrap;line-height:1.6;">
          ${contact.body}
        </div>

        <div style="margin-top:16px;">
          <a href="mailto:${contact.email}" style="display:inline-block;background:#000;color:#fff;padding:10px 24px;text-decoration:none;border-radius:4px;font-size:14px;">
            Reply to ${contact.name}
          </a>
        </div>
      </div>
      <div style="background:#f5f5f5;padding:12px;text-align:center;font-size:12px;color:#999;">
        This is an automated notification from your VILNÉR website.
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"VILNÉR Website" <${FROM_EMAIL}>`,
    to: NOTIFY_EMAIL,
    replyTo: contact.email,
    subject: `✉️ New Message from ${contact.name}`,
    html,
  });
}
