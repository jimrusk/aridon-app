import { NextRequest, NextResponse } from 'next/server';
import { getPublicServerClient } from '../../../../lib/supabase';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    if (!request.headers.get('content-type')?.includes('application/json')) return NextResponse.json({ error: 'JSON required.' }, { status: 415 });
    const body = await request.json();
    const db = getPublicServerClient();
    const { data, error } = await db.rpc('submit_4crcc_inquiry', { payload: body });
    if (error) throw new Error(error.message);
    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('4crcc inquiry failed', error);
    return NextResponse.json({ error: 'We could not send that inquiry. Please check the form and try again.' }, { status: 400, headers: { 'Cache-Control': 'no-store' } });
  }
}
