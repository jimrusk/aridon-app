import Link from 'next/link';
import { unstable_noStore as noStore } from 'next/cache';
import { getPublicServerClient } from '../../lib/supabase';
import ContactBusinessForm from './contact-business-form';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Member = {
  id: string; company: string; state: string; zip: string; stage: string;
  website: string | null; services: string | null; native_owned: boolean;
  contracting: boolean; public_email: string | null; public_phone: string | null;
  public_address: string | null; member_type: string; created_at: string;
};

function safeWebsite(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : null;
  } catch { return null; }
}

export default async function FourCornersDirectory() {
  noStore();
  const db = getPublicServerClient();
  const { data, error } = await db.rpc('list_public_4crcc_members');
  const members = (error ? [] : data || []) as Member[];

  return <main style={{ minHeight: '100vh', background: '#F5F0E6', color: '#15251F', fontFamily: 'Arial, sans-serif' }}>
    <header style={{ background: 'linear-gradient(135deg,#082D28,#145344)', color: '#fff', padding: '26px 20px 60px' }}>
      <div style={{ maxWidth: 1100, margin: 'auto' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}><strong>4CRCC · BUSINESS DIRECTORY</strong><Link href="/4crcc-os" style={{ color: '#fff', fontWeight: 800 }}>Business OS & Enrollment</Link></nav>
        <div style={{ marginTop: 55, color: '#9FE3CA', fontWeight: 900, fontSize: 12, letterSpacing: 1 }}>BUY FOUR CORNERS</div>
        <h1 style={{ fontSize: 'clamp(42px,7vw,72px)', lineHeight: .98, maxWidth: 850, margin: '12px 0' }}>Find businesses across the Four Corners region.</h1>
        <p style={{ maxWidth: 760, color: '#D9EEE6', fontSize: 18, lineHeight: 1.6 }}>Approved member businesses from New Mexico, Colorado, Utah and Arizona. Private contact and referral information is never displayed.</p>
      </div>
    </header>
    <section style={{ maxWidth: 1100, margin: 'auto', padding: '52px 20px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 24 }}><h2 style={{ margin: 0, fontSize: 32 }}>Member businesses</h2><Link href="/4crcc-os#intake" style={{ background: '#102F29', color: '#fff', padding: '12px 16px', borderRadius: 10, textDecoration: 'none', fontWeight: 900 }}>List Your Business</Link></div>
      {error && <div style={{ background: '#FBE6E1', color: '#8B2E22', borderRadius: 12, padding: 16 }}>The directory is temporarily unavailable.</div>}
      {!error && members.length === 0 && <div style={{ background: '#fff', border: '1px solid #D5CEC1', borderRadius: 16, padding: 26 }}>The first approved member listings are being prepared.</div>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }}>
        {members.map((member) => { const website = safeWebsite(member.website); return <article key={member.id} style={{ background: '#fff', border: '1px solid #D5CEC1', borderRadius: 16, padding: 20, boxShadow: '0 8px 25px rgba(27,46,39,.05)' }}>
          <div style={{ color: '#A34D26', fontSize: 12, fontWeight: 900 }}>{member.state}{member.zip ? ` · ${member.zip}` : ''}</div>
          <h3 style={{ fontSize: 24, margin: '9px 0' }}>{member.company}</h3>
          <p style={{ color: '#56625C', lineHeight: 1.6, minHeight: 50 }}>{member.services || '4CRCC member business'}</p>
          {(member.public_address || member.public_phone || member.public_email) && <div style={{ color: '#46534D', fontSize: 13, lineHeight: 1.7, marginBottom: 10 }}>{member.public_address && <div>{member.public_address}</div>}{member.public_phone && <div><a href={`tel:${member.public_phone}`} style={{ color: '#145344', fontWeight: 800 }}>{member.public_phone}</a></div>}{member.public_email && <div><a href={`mailto:${member.public_email}`} style={{ color: '#145344', fontWeight: 800 }}>{member.public_email}</a></div>}</div>}
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', margin: '12px 0' }}><span style={tag}>{member.stage}</span>{member.native_owned && <span style={tag}>Native-owned</span>}{member.contracting && <span style={tag}>Government contracting</span>}</div>
          <div style={{ display: 'flex', gap: 9, alignItems: 'center', flexWrap: 'wrap' }}>{website && <a href={website} target="_blank" rel="noreferrer" style={{ color: '#145344', fontWeight: 900 }}>Visit website →</a>}<ContactBusinessForm memberId={member.id} company={member.company} /></div>
        </article>; })}
      </div>
    </section>
  </main>;
}

const tag = { background: '#E5F2EC', color: '#28584A', borderRadius: 999, padding: '6px 9px', fontWeight: 800, fontSize: 12 };
