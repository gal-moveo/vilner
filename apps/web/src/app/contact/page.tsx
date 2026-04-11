'use client';

import { useState, FormEvent } from 'react';
import { useLocale } from '@/lib/locale-context';

const INSTAGRAM_URL = 'https://www.instagram.com/_vilner_';
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || '';

export default function ContactPage() {
  const { t, locale } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');

    try {
      const res = await fetch(`${STRAPI_URL}/api/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}),
        },
        body: JSON.stringify({
          data: {
            name,
            email,
            body: message,
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Contact form error:', err);
      setError(
        locale === 'he'
          ? 'שגיאה בשליחת ההודעה. נסו שוב או פנו אלינו באינסטגרם.'
          : 'Failed to send message. Please try again or contact us on Instagram.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-8 py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-3 text-center">
        {t.contactTitle}
      </h1>
      <p className="text-center text-neutral-500 mb-10">{t.contactSubtitle}</p>

      {submitted ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">&#10003;</div>
          <h2 className="text-xl font-bold mb-2">
            {locale === 'he' ? 'ההודעה נשלחה!' : 'Message sent!'}
          </h2>
          <p className="text-neutral-500">
            {locale === 'he' ? 'נחזור אליכם בהקדם' : "We'll get back to you soon"}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
              {t.contactName}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-black focus:outline-none transition-colors"
              placeholder={locale === 'he' ? 'השם שלכם' : 'Your name'}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
              {t.contactEmail}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-black focus:outline-none transition-colors"
              placeholder={locale === 'he' ? 'האימייל שלכם' : 'Your email'}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wider mb-2">
              {t.contactMessage}
            </label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-neutral-300 px-4 py-3 text-sm focus:border-black focus:outline-none transition-colors resize-none"
              placeholder={locale === 'he' ? 'מה תרצו לספר לנו?' : 'What would you like to tell us?'}
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full bg-black text-white py-3.5 text-sm font-bold uppercase tracking-[0.15em] hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending
              ? locale === 'he' ? 'שולח...' : 'Sending...'
              : t.contactSend}
          </button>
        </form>
      )}

      {/* Instagram alternative */}
      <div className="mt-12 text-center">
        <p className="text-sm text-neutral-500 mb-4">{t.contactOr}</p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-black px-6 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          @_vilner_
        </a>
      </div>
    </div>
  );
}
