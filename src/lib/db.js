import { createClient } from '@supabase/supabase-js';

let supabase;

function getSupabase() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to submit the form.');
  }

  if (!supabase) supabase = createClient(url, anonKey);
  return supabase;
}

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
    const { error } = await getSupabase().from('events').insert({
      visitor_id: getVisitorId(),
      name,
      utm_source: getSource(),
    });
    if (error) console.warn('Could not track event in Supabase:', error);
  } catch (error) {
    console.warn('Could not track event in Supabase:', error);
  }
}

export async function saveSignup({ name, phone, country, field }) {
  const { error } = await getSupabase().from('signups').insert({
    name,
    phone,
    country,
    field,
    visitor_id: getVisitorId(),
    utm_source: getSource(),
    messaged: false,
    replied: false,
  });
  if (!error) return { ok: true };
  console.error('Could not save signup in Supabase:', error);
  if (error.code === '23505') return { ok: true, duplicate: true };
  if (error.code === '23514') return { ok: false, reason: 'invalid_phone' };
  return { ok: false, reason: 'error' };
}
