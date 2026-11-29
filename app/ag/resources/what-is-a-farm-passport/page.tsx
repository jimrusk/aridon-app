import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'What Is a Farm Passport? Field Records as 45Z and Market Evidence | Aridon Ag',
  description: 'A Farm Passport is one organized record of what happened on a field or ranch, kept once and reused as evidence for 45Z clean fuel programs, buyers, verifiers and lenders. What goes in it, and why fuel producers are starting to ask for it.',
};

const contents = [
  ['Identity', 'Whose operation it is, where the land is, field and pasture maps, and who manages it.'],
  ['Practice log', 'What was done, where, and when: planting, grazing moves, rest periods, input applications with products and rates, harvest and shipping.'],
  ['Inputs and outputs', 'Seed, feed, fertilizer, fuel, and chemical records on the way in; yields, weights, and volumes on the way out, with receipts to match.'],
  ['Measurements', 'Soil tests, water records, rainfall, and any lab or field testing, dated and tied to a place.'],
  ['Chain of custody', 'What left the ranch, in what quantity, to whom, and when, so a buyer or a fuel producer can trace a load back to the field it came from.'],
];

export default function WhatIsAFarmPassport() {
  return (
    <main style={page}>
      <article style={shell}>
        <header>
          <div style={eyebrow}>ARIDON AG · RANCH RESOURCES</div>
          <h1 style={h1}>What is a Farm Passport? Turning field records into evidence</h1>
          <p style={lede}>A Farm Passport is one organized record of what actually happened on a field or a ranch: the practices, inputs, dates, places, and outputs, kept once and reused wherever proof is needed. Buyers, verifiers, lenders, and now fuel programs are all starting to ask for evidence instead of claims. The passport is how a ranch answers without rebuilding the story every time someone asks.</p>
        </header>

        <div style={body}>
          <section style={block}>
            <h2 style={h2}>What goes in a Farm Passport</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              {contents.map(([t, x]) => (
                <div key={t}><h3 style={h3}>{t}</h3><p style={para}>{x}</p></div>
              ))}
            </div>
          </section>

          <section style={block}>
            <h2 style={h2}>Why 45Z makes this a ranch issue</h2>
            <p style={para}>Section 45Z of the tax code gives a credit for clean transportation fuel produced in the United States. The credit is not a flat payment: it turns on the fuel&apos;s lifecycle greenhouse gas emissions rate, worked out with the Department of Energy&apos;s 45ZCF-GREET model. To claim it, a fuel producer has to document the feedstocks it used, where they came from, and the model inputs behind its emissions rate. Treasury and the IRS issued proposed regulations in February 2026, and IRS guidance has addressed how regenerative farming practices behind a feedstock may be taken into account.</p>
            <p style={para}>Follow that chain one step back and it lands on the ranch. A producer buying feedstock, or working with manure-based fuels, needs field-level records from the operations that supplied it: what was planted or grazed, what was applied, when, and what came off the land. Ranches that already keep those records in order can supply a premium market. Ranches that do not will be reconstructing them under deadline, or watching the load go to someone who can document theirs.</p>
            <p style={para}>The rules are still being finalized, so treat any specific number or date you hear with care and check the current IRS and USDA guidance before relying on it. The direction, though, is settled: documented practices are worth more than undocumented ones.</p>
          </section>

          <section style={block}>
            <h2 style={h2}>The same record, other doors</h2>
            <p style={para}>45Z is the newest reason, not the only one. Sustainability certification schemes such as ISCC and California&apos;s CARB programs ask for the same kind of field evidence. Buyers send stewardship questionnaires. Lenders ask what backs up a regenerative claim in a loan file. A passport kept once answers all of them, and the rancher, not the buyer, controls who sees it and for what.</p>
          </section>

          <section style={note}>
            <h2 style={h2}>How Aridon Ag fits</h2>
            <p style={para}>Aridon Ag Farm Passport organizes field records for 45Z, ISCC, and CARB readiness, with an evidence vault and owner-reviewed packages for buyers and verifiers. Record once, reuse the proof. Aridon Ag is free for ranchers. Always.</p>
            <p style={para}><Link href="/ag/farm-passport" style={cta}>See Farm Passport in Aridon Ag</Link></p>
            <p style={para}><Link href="/ag/resources/regenerative-grazing-records-lenders" style={cta}>Read which grazing records lenders ask for</Link></p>
          </section>

          <p style={fineprint}>General information only, not tax, legal, or program advice. Section 45Z rules are in proposed-regulation form and still developing; confirm current requirements with the IRS, USDA, or your program administrator.</p>
        </div>
      </article>
    </main>
  );
}

const page = { minHeight: '100vh', background: '#f4f1e8', color: '#18251d', fontFamily: 'Arial, sans-serif', padding: '54px 18px 70px' } as const;
const shell = { maxWidth: 820, margin: '0 auto' } as const;
const eyebrow = { color: '#356943', fontSize: 12, fontWeight: 950, letterSpacing: 1 } as const;
const h1 = { fontSize: 'clamp(34px,5.5vw,52px)', lineHeight: 1.05, letterSpacing: -1, margin: '12px 0 16px' } as const;
const lede = { fontSize: 20, lineHeight: 1.6, color: '#44544a' } as const;
const body = { marginTop: 30, display: 'grid', gap: 22 } as const;
const block = { background: '#fff', border: '1px solid #d8e1d5', borderRadius: 16, padding: 22 } as const;
const note = { background: '#e7ede2', border: '1px solid #c7d9bc', borderRadius: 16, padding: 22 } as const;
const h2 = { fontSize: 24, margin: '0 0 8px' } as const;
const h3 = { fontSize: 19, margin: '0 0 4px' } as const;
const para = { margin: '0 0 10px', lineHeight: 1.65, color: '#3d4a41', fontSize: 17 } as const;
const cta = { color: '#163d2a', fontWeight: 950, textDecoration: 'underline', textUnderlineOffset: 3 } as const;
const fineprint = { color: '#6b746d', fontSize: 13, lineHeight: 1.55 } as const;
