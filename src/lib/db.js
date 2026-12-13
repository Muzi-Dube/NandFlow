import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function getVisitorId() {
  let id = localStorage.getItem('visitor_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('visitor_id', id);
  }
  return id;
}

function getSource() {
  const fromUrl = new URLSearchParams(window.location.search).get('utm_source');
  if (fromUrl) sessionStorage.setItem('utm_source', fromUrl);
  return sessionStorage.getItem('utm_source') || 'direct';
}

export async function trackEvent(name) {
  try {
    await supabase.from('events').insert({
      visitor_id: getVisitorId(),
      name,
      utm_source: getSource(),
    });
  } catch (_) {} // tracking must never break the page
}

export async function saveSignup(phone, country, field) {
  const { error } = await supabase.from('signups').insert({
    phone,
    country,
    field,
    visitor_id: getVisitorId(),
    utm_source: getSource(),
  });
  if (!error) return { ok: true };
  if (error.code === '23505') return { ok: true, duplicate: true };
  if (error.code === '23514') return { ok: false, reason: 'invalid_phone' };
  return { ok: false, reason: 'error' };
}
