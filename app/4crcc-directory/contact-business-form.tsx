'use client';

import { useState } from 'react';

export default function ContactBusinessForm({ memberId, company }: { memberId: string; company: string }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState('sending');
    try {
      const response = await fetch('/api/4crcc/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...form, memberId }) });
      if (!response.ok) throw new Error();
      setState('sent');
    } catch { setState('error'); }
  }

  if (!open) return <button onClick={() => setOpen(true)} style={button}>Contact This Business</button>;
  if (state === 'sent') return <div role="status" style={success}>Inquiry sent to {company}. Your contact details remain private from the public directory.</div>;
  return <form onSubmit={submit} style={{ display: 'grid', gap: 8, marginTop: 12 }}>
    <strong>Contact {company}</strong>
    <input required maxLength={120} placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={input} />
    <input required type="email" maxLength={180} placeholder="Your email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={input} />
    <input maxLength={60} placeholder="Your phone (optional)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={input} />
    <textarea required minLength={10} maxLength={2000} placeholder="What can the business help you with?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ ...input, minHeight: 90, resize: 'vertical' }} />
    <div style={{ display: 'flex', gap: 7 }}><button disabled={state === 'sending'} style={button}>{state === 'sending' ? 'Sending…' : 'Send Inquiry'}</button><button type="button" onClick={() => setOpen(false)} style={secondary}>Cancel</button></div>
    {state === 'error' && <span role="alert" style={{ color: '#8B2E22', fontSize: 13 }}>Please check the form and try again.</span>}
  </form>;
}

const input = { width: '100%', border: '1px solid #AAAFA9', borderRadius: 8, padding: '10px 11px', fontSize: 14 };
const button = { border: 0, borderRadius: 9, padding: '10px 12px', background: '#145344', color: '#fff', fontWeight: 900, cursor: 'pointer' };
const secondary = { ...button, background: '#E8ECEA', color: '#234139' };
const success = { marginTop: 12, background: '#E5F2EC', color: '#28584A', padding: 12, borderRadius: 9, lineHeight: 1.45, fontSize: 13 };
