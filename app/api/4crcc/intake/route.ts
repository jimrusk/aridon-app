import { NextRequest, NextResponse } from 'next/server';
import { getPublicServerClient } from '../../../../lib/supabase';

export const runtime = 'nodejs';
const NO_STORE = { 'Cache-Control': 'no-store' };

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: NextRequest) {
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) return NextResponse.json({ error: 'JSON required.' }, { status: 415, headers: NO_STORE });
    const body = await request.json();
    const name = text(body?.name, 120);
    const email = text(body?.email, 180).toLowerCase();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'Name and a valid email are required.' }, { status: 400, headers: NO_STORE });

    if (!body?.consent) return NextResponse.json({ error: 'Member consent is required.' }, { status: 400, headers: NO_STORE });
    const payload = {
      name,
      email,
      company: text(body?.company, 160),
      phone: text(body?.phone, 60),
      zip: text(body?.zip, 20),
      state: text(body?.state, 3),
      stage: text(body?.stage, 30),
      website: text(body?.website, 300),
      services: text(body?.services, 1200),
      goal: text(body?.goal, 1800),
      nativeOwned: Boolean(body?.nativeOwned),
      contracting: Boolean(body?.contracting),
      directoryOptIn: Boolean(body?.directoryOptIn),
      matchedPrograms: Array.isArray(body?.matchedPrograms) ? body.matchedPrograms.slice(0, 12) : [],
      consent: true,
      testRecord: Boolean(body?.testRecord),
    };
    const db = getPublicServerClient();
    const { data, error } = await db.rpc('submit_4crcc_member', { payload });
    if (error) throw new Error(error.message);
    return NextResponse.json(data, { headers: NO_STORE });
  } catch (error) {
    console.error('4crcc intake failed', error);
    return NextResponse.json({ error: 'We could not save that member profile. Please try again.' }, { status: 500, headers: NO_STORE });
  }
}
