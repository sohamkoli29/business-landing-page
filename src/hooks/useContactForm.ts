'use client';

// src/hooks/useContactForm.ts
// Handles form submission via Web3Forms (https://web3forms.com).
// Free tier: unlimited submissions, no backend needed, emails delivered instantly.
// Rate limit: client-side 60s cooldown stored in memory (resets on page refresh).
// Web3Forms requires one public access key — get yours free at web3forms.com.

// ── Setup (one time) ─────────────────────────────────────────────────────────
// 1. Go to https://web3forms.com
// 2. Enter your email → get a free access key
// 3. Add to .env.local:
//    NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key_here
// ─────────────────────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface SubmitResult {
  ok: boolean;
  message: string;
}

// In-memory rate limit — one submission per 60s per browser session
let lastSubmitTime = 0;
const RATE_LIMIT_MS = 60_000;

export async function submitContactForm(
  data: ContactFormData,
  meta: { variant: string; siteName: string; contactEmail: string }
): Promise<SubmitResult> {
  // ── Client-side rate limit ────────────────────────────────────────────────
  const now = Date.now();
  const elapsed = now - lastSubmitTime;
  if (lastSubmitTime > 0 && elapsed < RATE_LIMIT_MS) {
    const remaining = Math.ceil((RATE_LIMIT_MS - elapsed) / 1000);
    return {
      ok: false,
      message: `Please wait ${remaining}s before submitting again.`,
    };
  }

  // ── Sanitise inputs ───────────────────────────────────────────────────────
  const sanitised = {
    name: data.name.trim().slice(0, 100),
    email: data.email.trim().toLowerCase().slice(0, 200),
    phone: data.phone.trim().slice(0, 30),
    message: data.message.trim().slice(0, 2000),
  };

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    console.error('NEXT_PUBLIC_WEB3FORMS_KEY is not set in .env.local');
    return { ok: false, message: 'Form is not configured. Please contact us directly.' };
  }

  // ── Web3Forms payload ─────────────────────────────────────────────────────
  // Web3Forms forwards all fields as a formatted email to your registered address.
  // `subject` and `from_name` customise the email appearance.
  const payload = {
    access_key: accessKey,
    subject: `New enquiry from ${meta.siteName} — ${sanitised.name}`,
    from_name: meta.siteName,
    // Web3Forms sends to the email registered with your access key.
    // The `replyto` field lets you reply directly to the visitor.
    replyto: sanitised.email,
    // Custom fields — all appear in the email body
    name: sanitised.name,
    email: sanitised.email,
    phone: sanitised.phone || 'Not provided',
    message: sanitised.message,
    variant: meta.variant,
    botcheck: '', // honeypot — must be empty
  };

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (result.success) {
      lastSubmitTime = Date.now(); // start the rate limit clock
      return { ok: true, message: 'Message sent! We\'ll get back to you within 24 hours.' };
    } else {
      return { ok: false, message: result.message || 'Submission failed. Please try again.' };
    }
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.' };
  }
}