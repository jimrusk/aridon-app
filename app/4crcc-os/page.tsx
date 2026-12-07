'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type StateCode = 'NM' | 'CO' | 'UT' | 'AZ';
type Stage = 'idea' | 'startup' | 'growth' | 'established';

const programs = [
  { name: 'San Juan College Enterprise Center', states: ['NM'], stages: ['idea', 'startup', 'growth'], tags: ['incubator', 'prototype'], action: 'Request incubation, makerspace or light-manufacturing support' },
  { name: 'Farmington SBDC', states: ['NM'], stages: ['idea', 'startup', 'growth', 'established'], tags: ['advising', 'capital'], action: 'Prepare a permission-based warm referral for confidential advising' },
  { name: 'New Mexico EDD', states: ['NM'], stages: ['growth', 'established'], tags: ['capital', 'workforce'], action: 'Screen for JTIP, LEDA, SSBCI and collateral assistance' },
  { name: 'SCAPE', states: ['CO', 'NM'], stages: ['startup', 'growth'], tags: ['accelerator', 'capital'], action: 'Assess accelerator and investor-readiness fit' },
  { name: 'Southwest Colorado SBDC', states: ['CO'], stages: ['idea', 'startup', 'growth', 'established'], tags: ['advising', 'capital'], action: 'Prepare a Colorado SBDC referral packet' },
  { name: 'Region 9 EDD', states: ['CO'], stages: ['startup', 'growth', 'established'], tags: ['capital', 'incentives'], action: 'Screen for business loans and Enterprise Zone incentives' },
  { name: 'Fort Lewis College Center for Innovation', states: ['CO'], stages: ['idea', 'startup', 'growth'], tags: ['innovation', 'workforce'], action: 'Match with innovation, AI, workforce and student resources' },
  { name: 'Utah SBDC Blanding / Moab', states: ['UT'], stages: ['idea', 'startup', 'growth', 'established'], tags: ['advising', 'capital'], action: 'Build a Utah SBDC consultation brief' },
  { name: 'USU Extension Business Programs', states: ['UT'], stages: ['startup', 'growth', 'established'], tags: ['ecommerce', 'agriculture'], action: 'Match with e-commerce, food, farm or manufacturing programs' },
  { name: 'Arizona Commerce Authority', states: ['AZ'], stages: ['idea', 'startup', 'growth', 'established'], tags: ['training', 'capital'], action: 'Match with Academy, Boot Camp, SSBCI or Business One Stop' },
  { name: 'Navajo DED / NSBCI', states: ['NM', 'CO', 'UT', 'AZ'], stages: ['startup', 'growth', 'established'], tags: ['native', 'capital'], action: 'Check Navajo eligibility and prepare an RBDO / NSBCI referral' },
  { name: 'Change Labs', states: ['NM', 'CO', 'UT', 'AZ'], stages: ['idea', 'startup', 'growth'], tags: ['native', 'accelerator'], action: 'Connect eligible Native founders with culturally grounded support' },
  { name: 'APEX Accelerators', states: ['NM', 'CO', 'UT', 'AZ'], stages: ['startup', 'growth', 'established'], tags: ['contracting'], action: 'Start government-contracting readiness and certification review' },
];


const contacts: Record<string, { phone?: string; phoneLabel?: string; email?: string; web: string; webLabel?: string }> = {
  'San Juan College Enterprise Center': { phone: '+15055663700', phoneLabel: '(505) 566-3700', email: 'enterprisecenter@sanjuancollege.edu', web: 'https://www.sanjuancollege.edu/community/enterprise-center/' },
  'Farmington SBDC': { phone: '+15055663528', phoneLabel: '(505) 566-3528', email: 'sbdc@sanjuancollege.edu', web: 'https://www.sanjuancollege.edu/community/small-business-development-center/' },
  'New Mexico EDD': { phone: '+15058270300', phoneLabel: '(505) 827-0300', email: 'info@edd.nm.gov', web: 'https://edd.newmexico.gov/' },
  'SCAPE': { phone: '+19703170880', phoneLabel: '970-317-0880', web: 'https://www.goscape.org/' },
  'Southwest Colorado SBDC': { phone: '+19709035424', phoneLabel: '970-903-5424', email: 'shepherd_m@fortlewis.edu', web: 'https://sbdc.colorado.gov/southwest' },
  'Region 9 EDD': { phone: '+19702479621', phoneLabel: '(970) 247-9621', web: 'https://www.region9edd.org/' },
  'Fort Lewis College Center for Innovation': { phone: '+19709032289', phoneLabel: '(970) 903-2289', email: 'flcdowntown@fortlewis.edu', web: 'https://innovation.fortlewis.edu/' },
  'Utah SBDC Blanding / Moab': { phone: '+14356135460', phoneLabel: '435-613-5460', email: 'Roger.Koyle@usu.edu', web: 'https://utahsbdc.org/' },
  'USU Extension Business Programs': { phone: '+14354214243', phoneLabel: '435-421-4243', email: 'jacob.webb@usu.edu', web: 'https://extension.usu.edu/' },
  'Arizona Commerce Authority': { phone: '+16028451295', phoneLabel: '(602) 845-1295', web: 'https://www.azcommerce.com/' },
  'Navajo DED / NSBCI': { phone: '+19288716544', phoneLabel: '(928) 871-6544', email: 'navajoeconomy@navajo-nsn.gov', web: 'https://navajoeconomy.org/' },
  'Change Labs': { phone: '+16027262228', phoneLabel: '(602) 726-2228', email: 'hello@nativestartup.org', web: 'https://www.changelabs.org/' },
  'APEX Accelerators': { phone: '+15052245965', phoneLabel: '505-224-5965 (NM office)', email: 'nmapex@sfcc.edu', web: 'https://www.apexaccelerators.us/', webLabel: 'Find your local APEX office' },
};

const goals: [string, string, string[]][] = [
  ['Start a business', 'Form it, license it, and get your first footing.', ['Farmington SBDC', 'Southwest Colorado SBDC', 'Utah SBDC Blanding / Moab', 'San Juan College Enterprise Center']],
  ['Get money for my business', 'Loans, grants, incentives, and getting capital-ready.', ['New Mexico EDD', 'Region 9 EDD', 'Farmington SBDC', 'Arizona Commerce Authority']],
  ['Get advice or a mentor', 'Free, confidential advising from people who do this every day.', ['Farmington SBDC', 'Southwest Colorado SBDC', 'Utah SBDC Blanding / Moab', 'USU Extension Business Programs']],
  ['Find space or equipment', 'Incubation, makerspace, and light-manufacturing support.', ['San Juan College Enterprise Center', 'Fort Lewis College Center for Innovation', 'Change Labs']],
  ['Grow my company faster', 'Accelerator support, investor readiness, and selling online.', ['SCAPE', 'Fort Lewis College Center for Innovation', 'USU Extension Business Programs']],
  ['Sell to the government', 'Contracting readiness, certification, and bid matching.', ['APEX Accelerators']],
  ['Native-owned business support', 'Programs built for tribal enterprises and Native founders.', ['Navajo DED / NSBCI', 'Change Labs']],
  ['Hire and train workers', 'Training money, workforce programs, and student talent.', ['New Mexico EDD', 'Fort Lewis College Center for Innovation', 'Arizona Commerce Authority']],
];
const modules = [
  ['Regional Intake', 'One member profile routes each business by state, tribal eligibility, industry, stage and goal.'],
  ['Funding Match', 'Loans, grants, incentives, workforce reimbursements and capital-readiness tasks in one queue.'],
  ['Startup 4 Corners', 'Idea validation through formation, first customer, incubation, financing and graduation.'],
  ['Business Growth Center', 'Operational diagnostics, sales systems, workforce, automation, expansion and succession.'],
  ['Member Operations', 'CRM, estimates, proposals, invoices, follow-up, marketing, inventory, SOPs and employee onboarding.'],
  ['Contracting Center', 'Federal, state, municipal and tribal bid matching, readiness, certification and deadline tracking.'],
  ['Member Marketplace', 'Buy Four Corners directory with local, Native-owned, veteran-owned and women-owned filters.'],
  ['Warm Referrals', 'Member-authorized handoffs to partner programs with status, next step and outcome tracking.'],
  ['Regional Outcomes', 'Jobs, capital, contracts, revenue, startups, retention and completed referrals—not vanity metrics.'],
];

const startupSteps = ['Validate the need', 'Form and license', 'Test the market', 'Build the financial model', 'Prototype or MVP', 'Win the first customer', 'Enter incubation', 'Prepare for capital', 'Graduate to growth'];

const membershipLevels = [
  ['Other Chambers', 'Free', 'Reciprocal chamber participation, regional directory presence and coordinated referrals.'],
  ['Startup', '$99/year', 'Startup 4 Corners pathway, directory listing, program matching and foundational tools.'],
  ['Small Business', '$299/year', 'Full member directory, Business OS tools, referrals, funding matches and growth resources.'],
  ['Growth Business', '$499/year', 'Expansion support, contracting readiness, workforce resources and advanced Business OS tools.'],
  ['Regional Partner', '$1,000/year', 'Regional visibility, partner referrals, program collaboration and outcome reporting.'],
  ['Corporate Sponsor', '$2,500–$10,000/year', 'Regional sponsorship, leadership visibility, initiative support and customized engagement.'],
];

export default function FourCornersBusinessOS() {
  const [state, setState] = useState<StateCode>('NM');
  const [stage, setStage] = useState<Stage>('startup');
  const [nativeOwned, setNativeOwned] = useState(false);
  const [contracting, setContracting] = useState(false);
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', company: '', zip: '', website: '', services: '', goal: '' });
  const [consent, setConsent] = useState(false);
  const [directoryOptIn, setDirectoryOptIn] = useState(false);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; id?: string } | null>(null);
  const matches = useMemo(() => programs.filter((program) => program.states.includes(state) && program.stages.includes(stage) && (!program.tags.includes('native') || nativeOwned) && (!program.tags.includes('contracting') || contracting)).slice(0, 6), [state, stage, nativeOwned, contracting]);

  async function saveMember() {
    if (!profile.name.trim() || !profile.email.trim()) return setResult({ ok: false, message: 'Name and email are required.' });
    if (!consent) return setResult({ ok: false, message: 'Please approve saving the profile and preparing the selected referrals.' });
    setSaving(true); setResult(null);
    try {
      const payload = { ...profile, state, stage, nativeOwned, contracting, directoryOptIn, matchedPrograms: matches.map((m) => ({ name: m.name, nextAction: m.action })), consent: true };
      const response = await fetch('/api/4crcc/intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'Unable to save the member profile.');
      const saved = { ...payload, memberId: data.memberId || '', savedAt: new Date().toISOString() };
      localStorage.setItem('4crcc-member-profile', JSON.stringify(saved));
      setResult({ ok: true, id: data.memberId || '', message: `Profile saved. ${matches.length} partner referrals are ready.${directoryOptIn ? ' Your public business listing is pending a quick 4CRCC review.' : ' Your contact information remains private.'}` });
    } catch (error) {
      setResult({ ok: false, message: error instanceof Error ? error.message : 'Unable to save the member profile.' });
    } finally { setSaving(false); }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#F5F0E6', color: '#15251F', fontFamily: 'Arial, sans-serif' }}>
      <section style={{ background: 'linear-gradient(135deg,#082D28 0%,#145344 62%,#A85B2D 140%)', color: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: 'auto', padding: '24px 20px 72px' }}>
          <nav style={nav}><strong style={{ letterSpacing: 1 }}>4CRCC · BUSINESS OS</strong><div style={navLinks}><a href="#goals" style={navLink}>What Do You Want to Do?</a><a href="#intake" style={navLink}>Find My Programs</a><Link href="/4crcc-directory" style={navLink}>Business Directory</Link><a href="#membership" style={navLink}>Membership</a><a href="#app" style={navLink}>Get the App</a><Link href="/customer/login" style={navLink}>Member Sign In</Link></div></nav>
          <img src="/4crcc/four-corners-hero.jpg" alt="The Four Corners: Utah, Colorado, Arizona, New Mexico" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 22, marginTop: 28 }} />
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.25fr .75fr', gap: 34, paddingTop: 68, alignItems: 'center' }}>
            <div><div style={eyebrowLight}>POWERED BY ARIDON BUSINESS OS</div><h1 style={{ fontSize: 'clamp(46px,7.5vw,82px)', lineHeight: .94, letterSpacing: -3, margin: '16px 0 22px' }}>One front door for business across the Four Corners.</h1><p style={{ fontSize: 20, lineHeight: 1.65, color: '#D9EEE6', maxWidth: 780 }}>The 4CRCC Business OS connects members to the right programs, prepares them to qualify, helps them execute, and measures the result across New Mexico, Colorado, Utah and Arizona.</p><div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 27 }}><a href="#intake" style={primaryLight}>Find My Best Next Step</a><a href="#platform" style={outlineLight}>Explore the Member OS</a></div></div>
            <div style={{ background: 'rgba(5,30,26,.72)', border: '1px solid #4D8273', borderRadius: 22, padding: 22 }}><div style={eyebrowLight}>MEMBER COMMAND CENTER</div>{['Your business profile', 'Matched programs and incentives', 'Capital-readiness checklist', 'Sales and operations workspace', 'Partner referrals and status', 'Measured business outcomes'].map((x, i) => <div key={x} style={{ display: 'flex', gap: 10, padding: '11px 0', borderTop: i ? '1px solid #315B51' : 0 }}><span style={number}>{i + 1}</span><span>{x}</span></div>)}</div>
          </div>
        </div>
      </section>

      <section id="goals" style={section}><div style={eyebrow}>START WHERE YOU ARE</div><h2 style={title}>What do you want to do?</h2><p style={lead}>Pick the thing you came for. Each path names the organizations that do that work and how to reach them today. If you would rather be matched automatically, the intake below does it in one pass.</p><div style={{ ...cardGrid, marginTop: 24 }}>{goals.map(([goal, line, orgs]) => <article key={goal} style={{ background: '#fff', border: '1px solid #D8D1C4', borderRadius: 14, padding: 16 }}><strong style={{ fontSize: 17 }}>{goal}</strong><p style={{ color: '#5B655F', fontSize: 14, lineHeight: 1.5, margin: '6px 0 8px' }}>{line}</p>{orgs.map((name) => contacts[name] ? <div key={name} style={{ fontSize: 14, padding: '6px 0', borderTop: '1px solid #EEE7D8' }}><a href={contacts[name].web} target="_blank" rel="noreferrer" style={{ fontWeight: 700, color: '#145344', textDecoration: 'none' }}>{name}</a>{contacts[name].phone ? <span> · <a href={'tel:' + contacts[name].phone} style={{ color: '#A85B2D', textDecoration: 'none', fontWeight: 700 }}>{contacts[name].phoneLabel}</a></span> : null}</div> : null)}</article>)}</div><p style={{ marginTop: 22, fontSize: 15 }}>Not sure which path is yours? <a href="#intake" style={{ color: '#A85B2D', fontWeight: 800 }}>Start the intake and we will match you.</a></p></section>

      <section id="intake" style={section}><div style={eyebrow}>GUIDED REGIONAL INTAKE</div><h2 style={title}>Tell us once. See the programs that fit.</h2><p style={lead}>This first-pass matcher demonstrates the member experience. A complete intake also captures location, ownership, industry, employees, revenue, financing needs and growth objectives—with member consent controlling every referral.</p>
        <div className="intake-grid" style={{ display: 'grid', gridTemplateColumns: '.78fr 1.22fr', gap: 18, marginTop: 25 }}>
          <div style={panel}><Field label="Your name"><input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} style={input} placeholder="Member name" /></Field><Field label="Business email (kept private)"><input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} style={input} placeholder="you@business.com" /></Field><Field label="Business name"><input value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} style={input} placeholder="Company or startup" /></Field><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}><Field label="Phone (kept private)"><input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} style={input} placeholder="Phone" /></Field><Field label="ZIP code"><input value={profile.zip} onChange={(e) => setProfile({ ...profile, zip: e.target.value })} style={input} placeholder="ZIP" /></Field></div><Field label="Business website"><input value={profile.website} onChange={(e) => setProfile({ ...profile, website: e.target.value })} style={input} placeholder="https://yourbusiness.com" /></Field><Field label="Services for the public directory"><textarea value={profile.services} onChange={(e) => setProfile({ ...profile, services: e.target.value })} style={{ ...input, minHeight: 72, resize: 'vertical' }} placeholder="What your business provides" /></Field><Field label="Primary state"><select value={state} onChange={(e) => setState(e.target.value as StateCode)} style={input}><option value="NM">New Mexico</option><option value="CO">Colorado</option><option value="UT">Utah</option><option value="AZ">Arizona</option></select></Field><Field label="Business stage"><select value={stage} onChange={(e) => setStage(e.target.value as Stage)} style={input}><option value="idea">Idea</option><option value="startup">Startup</option><option value="growth">Growing business</option><option value="established">Established business</option></select></Field><Field label="What do you need help with first?"><textarea value={profile.goal} onChange={(e) => setProfile({ ...profile, goal: e.target.value })} style={{ ...input, minHeight: 86, resize: 'vertical' }} placeholder="Funding, first customers, hiring, expansion, contracting..." /></Field><Check checked={nativeOwned} onChange={setNativeOwned} label="Native-owned or tribal enterprise" /><Check checked={contracting} onChange={setContracting} label="Interested in government contracting" /><Check checked={directoryOptIn} onChange={setDirectoryOptIn} label="List my business in the public 4CRCC directory after review" /><Check checked={consent} onChange={setConsent} label="Save my member profile and prepare warm referrals to the matched programs" /><button onClick={saveMember} disabled={saving} style={{ ...primaryDark, border: 0, width: '100%', cursor: saving ? 'wait' : 'pointer', opacity: saving ? .65 : 1 }}>{saving ? 'Saving member profile…' : 'Save Profile & Request Referrals'}</button>{result && <div role="status" style={{ marginTop: 12, padding: 13, borderRadius: 10, background: result.ok ? '#E5F2EC' : '#FBE6E1', color: result.ok ? '#28584A' : '#8B2E22', lineHeight: 1.5, fontSize: 14 }}><strong>{result.ok ? 'Member dashboard created.' : 'Action needed.'}</strong><br />{result.message}{result.id && <><br /><span style={{ fontSize: 12 }}>Reference: {result.id}</span></>}</div>}<div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: '#E5F2EC', color: '#28584A', lineHeight: 1.55, fontSize: 14 }}><strong>Privacy rule:</strong> Email, phone, goals and referral activity stay private. Only approved businesses that opt in appear in the public directory.</div></div>
          <div style={panel}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}><strong style={{ fontSize: 20 }}>Recommended pathway</strong><span style={pill}>{matches.length} matches</span></div><div style={{ display: 'grid', gap: 10, marginTop: 15 }}>{matches.map((m) => <article key={m.name} style={{ border: '1px solid #D8D1C4', borderRadius: 13, padding: 15, background: '#FFFEFB' }}><strong>{m.name}</strong><div style={{ color: '#5B655F', fontSize: 14, lineHeight: 1.5, marginTop: 5 }}>{m.action}</div><div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 9 }}>{m.tags.map((tag) => <span key={tag} style={tagStyle}>{tag}</span>)}</div>{contacts[m.name] ? <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 11 }}>{contacts[m.name].phone ? <a href={'tel:' + contacts[m.name].phone} style={{ display: 'inline-block', background: '#0E7C7B', color: '#fff', fontWeight: 700, fontSize: 13.5, padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>Call {contacts[m.name].phoneLabel}</a> : null}{contacts[m.name].email ? <a href={'mailto:' + contacts[m.name].email} style={{ display: 'inline-block', background: '#0B2239', color: '#fff', fontWeight: 700, fontSize: 13.5, padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>Email</a> : null}<a href={contacts[m.name].web} target="_blank" rel="noreferrer" style={{ display: 'inline-block', background: '#0B2239', color: '#fff', fontWeight: 700, fontSize: 13.5, padding: '8px 14px', borderRadius: 8, textDecoration: 'none' }}>{contacts[m.name].webLabel || 'Website'}</a></div> : null}</article>)}</div></div>
        </div>
      </section>

      <section id="platform" style={{ background: '#102F29', color: '#fff', padding: '76px 20px' }}><div style={{ maxWidth: 1180, margin: 'auto' }}><div style={eyebrowLight}>THE MEMBER PLATFORM</div><h2 style={{ ...title, color: '#fff' }}>Advice becomes execution. Referrals become outcomes.</h2><div style={cardGrid}>{modules.map(([name, text], i) => <article key={name} style={{ background: i === 0 ? '#D66E36' : '#173F36', border: '1px solid #37665A', borderRadius: 17, padding: 19 }}><div style={{ fontSize: 12, fontWeight: 900, color: i === 0 ? '#FFF3E9' : '#85D6BA' }}>{String(i + 1).padStart(2, '0')}</div><h3 style={{ fontSize: 21, margin: '9px 0 7px' }}>{name}</h3><p style={{ lineHeight: 1.6, color: i === 0 ? '#FFF8F1' : '#C8E0D8', margin: 0 }}>{text}</p></article>)}</div></div></section>

      <section id="startup" style={section}><div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}><div><div style={eyebrow}>STARTUP 4 CORNERS</div><h2 style={title}>A clear path from idea to operating company.</h2><p style={lead}>Founders move through measurable gates and enter the Business Growth Center when the company is ready—while partner organizations provide the specialized advising, capital and incubation they already do best.</p></div><div style={{ display: 'grid', gap: 7 }}>{startupSteps.map((step, i) => <div key={step} style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#fff', border: '1px solid #D7D0C4', borderRadius: 12, padding: '11px 13px' }}><span style={{ ...number, background: i < 3 ? '#D66E36' : '#173F36', color: '#fff' }}>{i + 1}</span><strong>{step}</strong></div>)}</div></div></section>

      <section id="membership" style={{ background: '#FFFDF8', padding: '76px 20px' }}><div style={{ maxWidth: 1180, margin: 'auto' }}><div style={eyebrow}>4CRCC MEMBERSHIP</div><h2 style={title}>Regional access priced for every stage.</h2><p style={lead}>Other chambers participate free so 4CRCC strengthens—not competes with—the organizations already serving local businesses.</p><div style={cardGrid}>{membershipLevels.map(([name, price, description], i) => <article key={name} style={{ background: i === 0 ? '#E5F2EC' : '#fff', border: '1px solid #CFC8BC', borderRadius: 16, padding: 19 }}><div style={{ fontSize: 12, fontWeight: 900, color: '#A34D26' }}>{name}</div><h3 style={{ fontSize: 27, margin: '8px 0' }}>{price}</h3><p style={{ color: '#56625C', lineHeight: 1.55, margin: 0 }}>{description}</p></article>)}</div></div></section>

      <section style={{ background: '#DDEBE4', padding: '72px 20px' }}><div style={{ maxWidth: 1180, margin: 'auto' }}><div style={eyebrow}>PARTNER NETWORK</div><h2 style={title}>One coordinated regional system. Existing experts stay in their lane.</h2><p style={lead}>The 4CRCC OS does not replace SBDCs, colleges, tribal programs, accelerators or lenders. It improves discovery, readiness, warm handoffs, implementation and follow-through.</p><div style={{ ...cardGrid, marginTop: 24 }}>{['San Juan College & Farmington SBDC', 'SCAPE, Southwest Colorado SBDC & Region 9', 'Fort Lewis College Center for Innovation', 'Utah SBDC Blanding / Moab & USU', 'Navajo DED, RBDOs & Change Labs', 'Arizona Commerce Authority', 'APEX Accelerators', 'Local chambers, lenders and workforce partners'].map((p) => <div key={p} style={{ background: '#fff', border: '1px solid #BFD2C9', borderRadius: 14, padding: 16, fontWeight: 800 }}>{p}</div>)}</div></div></section>

      <section style={{ background: '#D66E36', color: '#fff', padding: '64px 20px', textAlign: 'center' }}><div style={{ maxWidth: 900, margin: 'auto' }}><div style={{ fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>FOUR STATES · TRIBAL NATIONS · ONE BUSINESS REGION</div><h2 style={{ fontSize: 'clamp(36px,5vw,58px)', lineHeight: 1, margin: '12px 0 16px' }}>Every member gets the right next step—and help completing it.</h2><a href="#intake" style={primaryDark}>Start the Regional Intake</a></div></section>
      <section id="app" style={{ background: '#0B2239', color: '#fff', padding: '64px 20px', textAlign: 'center' }}><div style={{ maxWidth: 900, margin: 'auto' }}><img src="/4crcc/icon-192.png" alt="4CRCC app icon" width={84} height={84} style={{ borderRadius: 20 }} /><div style={{ fontSize: 12, fontWeight: 900, letterSpacing: 1, marginTop: 16 }}>THE MEMBER APP</div><h2 style={{ fontSize: 'clamp(32px,4.5vw,50px)', lineHeight: 1.05, margin: '12px 0 14px' }}>Take 4CRCC with you.</h2><p style={{ fontSize: 17, lineHeight: 1.55, maxWidth: 640, margin: '0 auto 24px', color: '#CFE0EA' }}>Download the 4CRCC Business OS app to your phone or computer. It works offline, saves your member profile on your own device, and shows your matched programs and capital-readiness checklist wherever you are.</p><a href="/4crcc/4crcc-os-app.html" download style={{ display: 'inline-block', background: '#0E7C7B', color: '#fff', fontWeight: 800, fontSize: 17, padding: '14px 30px', borderRadius: 10, textDecoration: 'none' }}>Download the app</a><p style={{ fontSize: 13, color: '#9FB4C4', marginTop: 14 }}>One file, no account and no app store. Open it, fill in the intake, and add it to your home screen to keep the 4CRCC icon in your app folder.</p></div></section>
      <footer style={{ padding: 28, textAlign: 'center', fontSize: 13, color: '#65706B' }}>4CRCC Business OS · Powered by Aridon · <Link href="/business-os" style={{ color: 'inherit', fontWeight: 800 }}>Aridon Executive OS</Link></footer>
      <style>{`@media(max-width:820px){.hero-grid,.intake-grid,.two-col{grid-template-columns:1fr !important}.hero-grid h1{letter-spacing:-2px !important}}`}</style>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label style={{ display: 'grid', gap: 7, marginBottom: 15 }}><span style={{ fontSize: 13, fontWeight: 850 }}>{label}</span>{children}</label>; }
function Check({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) { return <label style={{ display: 'flex', gap: 9, alignItems: 'center', margin: '12px 0', fontSize: 14 }}><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} style={{ width: 18, height: 18 }} />{label}</label>; }

const nav = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 15, flexWrap: 'wrap' as const };
const navLinks = { display: 'flex', gap: 8, flexWrap: 'wrap' as const };
const navLink = { color: '#E8F4EF', textDecoration: 'none', border: '1px solid #4F8174', borderRadius: 999, padding: '9px 12px', fontSize: 13, fontWeight: 800 };
const eyebrow = { color: '#A34D26', fontWeight: 900, fontSize: 12, letterSpacing: 1 };
const eyebrowLight = { color: '#9FE3CA', fontWeight: 900, fontSize: 12, letterSpacing: 1 };
const title = { fontSize: 'clamp(35px,5vw,55px)', lineHeight: 1.02, letterSpacing: -1.5, margin: '10px 0 14px' };
const lead = { maxWidth: 860, color: '#56625C', fontSize: 17, lineHeight: 1.65 };
const section = { maxWidth: 1180, margin: 'auto', padding: '76px 20px' };
const panel = { background: '#fff', border: '1px solid #D5CEC1', borderRadius: 18, padding: 20, boxShadow: '0 10px 30px rgba(27,46,39,.06)' };
const input = { width: '100%', fontSize: 16, border: '1px solid #AAAFA9', borderRadius: 10, padding: '12px 13px', background: '#fff', color: '#15251F' };
const pill = { background: '#E3F2EB', color: '#27604D', borderRadius: 999, padding: '6px 9px', fontWeight: 850, fontSize: 12 };
const tagStyle = { background: '#F0ECE3', borderRadius: 999, padding: '5px 8px', color: '#655F55', fontSize: 11, fontWeight: 800 };
const cardGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(235px,1fr))', gap: 11, marginTop: 25 };
const number = { width: 27, height: 27, borderRadius: 999, background: '#9FE3CA', color: '#12382D', display: 'grid', placeItems: 'center', flex: '0 0 auto', fontSize: 12, fontWeight: 900 };
const primaryLight = { background: '#F7B267', color: '#2B180A', padding: '14px 18px', borderRadius: 11, textDecoration: 'none', fontWeight: 900 };
const outlineLight = { border: '1px solid #75A99A', color: '#fff', padding: '13px 17px', borderRadius: 11, textDecoration: 'none', fontWeight: 850 };
const primaryDark = { display: 'inline-block', marginTop: 14, background: '#102F29', color: '#fff', padding: '14px 19px', borderRadius: 11, textDecoration: 'none', fontWeight: 900 };
