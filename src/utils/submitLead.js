/**
 * Shared counselling lead validation & submission helper.
 * Posts JSON to VITE_COUNSELLING_WEBHOOK_URL when configured, and always
 * returns a pre-filled WhatsApp fallback URL so student enquiries are never lost.
 */
export function buildWhatsAppUrl({ name, phone, course, campus }) {
  const num = import.meta.env.VITE_WHATSAPP_NUMBER || '919159499973';
  const msg = `Hi ASET Admissions, I would like free counselling.\nName: ${name}\nPhone: ${phone}\nCourse: ${course}\nCampus: ${campus}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

export function validateLead({ name, phone }) {
  if (!name || !name.trim()) {
    return 'Please enter your full name.';
  }
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return 'Please enter a valid mobile number (7–15 digits).';
  }
  return '';
}

export async function submitLead(payload) {
  const error = validateLead(payload);
  if (error) {
    throw new Error(error);
  }

  const normalized = {
    name: payload.name.trim(),
    phone: String(payload.phone).trim(),
    email: (payload.email || '').trim(),
    course: payload.course || 'B.Sc. Catering & Hotel Administration',
    campus: payload.campus || 'Chennai',
    ...(payload.captchaToken ? { captchaToken: payload.captchaToken } : {}),
    source: payload.source || 'website',
    submittedAt: new Date().toISOString(),
  };

  const webhook = import.meta.env.VITE_COUNSELLING_WEBHOOK_URL;
  if (payload.captchaToken && !webhook) {
    throw new Error('Admissions form is not connected yet. Please call admissions to enquire.');
  }
  if (webhook) {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(normalized),
    });
    if (!res.ok) {
      throw new Error('Unable to submit right now. Please try WhatsApp or call +91 91594 99973.');
    }
  }

  return {
    ok: true,
    whatsappUrl: buildWhatsAppUrl(normalized),
  };
}
