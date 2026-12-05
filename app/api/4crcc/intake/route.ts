import { NextRequest, NextResponse } from 'next/server';
import { getServerClient } from '../../../../lib/supabase';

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

    const record = {
      name,
      company: text(body?.company, 160),
      email,
      status: '4crcc_referral_requested',
      notes: JSON.stringify({
        phone: text(body?.phone, 60),
        zip: text(body?.zip, 20),
        state: text(body?.state, 3),
        stage: text(body?.stage, 30),
        nativeOwned: Boolean(body?.nativeOwned),
        contracting: Boolean(body?.contracting),
        goal: text(body?.goal, 1800),
        matchedPrograms: Array.isArray(body?.matchedPrograms) ? body.matchedPrograms.slice(0, 12) : [],
        consent: Boolean(body?.consent),
        referralStatus: 'requested',
        source: '4crcc-business-os',
        testRecord: Boolean(body?.testRecord),
        submittedAt: new Date().toISOString(),
      }),
    };
    if (!body?.consent) return NextResponse.json({ error: 'Member consent is required.' }, { status: 400, headers: NO_STORE });
    const db = getServerClient();
    const { data, error } = await db.from('leads').insert(record).select('id').single();
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true, memberId: data.id }, { headers: NO_STORE });
  } catch (error) {
    console.error('4crcc intake failed', error);
    return NextResponse.json({ error: 'We could not save that member profile. Please try again.' }, { status: 500, headers: NO_STORE });
  }
}
