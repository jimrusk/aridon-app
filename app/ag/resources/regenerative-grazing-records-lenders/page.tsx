import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Regenerative Grazing Records Your Lender Will Actually Ask For | Aridon Ag',
  description: 'Lenders underwrite cash flow and risk, not intentions. The grazing, soil, rainfall, livestock performance and financial records that connect regenerative practice to numbers a lender can use, and how to present them.',
};

const records = [
  ['The grazing record', 'Pasture by pasture: dates cattle went in and came out, head counts, and rest periods. A planned rotation on paper is a claim; a dated move log is evidence.'],
  ['Photo points', 'The same spots, photographed the same way, season after season. Cheap, hard to argue with, and often the first thing that convinces a skeptical reviewer the ground is changing.'],
  ['Soil tests over time', 'Same fields, same lab where you can, dated results. One test is a snapshot; three years of tests are a trend.'],
  ['Rainfall records', 'A rain gauge log, dated. In dry country, half of every outcome argument is about rainfall, and the log settles it.'],
  ['Livestock performance', 'Pregnancy rates, weaning weights, and death loss by year. Regenerative grazing that costs production will show here first, and so will grazing that improves it.'],
  ['Input spending by year', 'Feed, hay, fertilizer, and chemical spend, year by year. A falling hay bill across dry years is the kind of evidence a lender can price.'],
  ['The financial statements', 'Balance sheet and cash flow with the practice changes marked on the timeline. Cost per head next to the years the grazing changed tells the story in the lender&apos;s own language.'],
  ['Program paperwork', 'If you hold NRCS cost share or similar support, keep the conservation plan, practice documentation, invoices, and completion records together. Programs and lenders ask for the same proof.'],
];

export default function GrazingRecordsLenders() {
  return (
    <main style={page}>
      <article style={shell}>
        <header>
          <div style={eyebrow}>ARIDON AG · RANCH RESOURCES</div>
          <h1 style={h1}>Regenerative grazing records your lender will actually ask for</h1>
          <p style={lede}>Lenders underwrite cash flow and risk, not intentions. A rancher who says the land is getting better is telling a story. A rancher who hands over three years of dated records is presenting evidence. These are the records that connect regenerative grazing practice to numbers a lender, an insurer, or a cost-share program can actually use.</p>
        </header>

        <div style={body}>
          <section style={block}>
            <div style={{ display: 'grid', gap: 14 }}>
              {records.map(([t, x]) => (
                <div key={t}><h3 style={h3}>{t}</h3><p style={para}>{x}</p></div>
              ))}
            </div>
          </section>

          <section style={block}>
            <h2 style={h2}>How to present it</h2>
            <p style={para}>Put three years side by side. Mark the dates the practices changed. Put the outcomes next to the practices: forage and soil results on one line, livestock performance and cost per head on the next. The lender&apos;s real question is whether the change lowered your risk or raised your margin, and a clean timeline answers it without a speech.</p>
            <p style={para}>Be straight about the hard years. Records that show a drought and how the operation came through it build more confidence than records with the bad year missing. No set of records guarantees a loan; what records do is remove the guesswork, and guesswork is what gets priced against you.</p>
          </section>

          <section style={note}>
            <h2 style={h2}>How Aridon Ag fits</h2>
            <p style={para}>Aridon Ag underwriting readiness keeps the risk records, financial evidence, and practice history above organized before you apply, and Money &amp; Funding carries the same evidence into program applications. Aridon Ag is free for ranchers. Always.</p>
            <p style={para}><Link href="/ag/regenerative/underwriting" style={cta}>See underwriting readiness in Aridon Ag</Link></p>
            <p style={para}><Link href="/ag/funding" style={cta}>See the Money &amp; Funding workflow</Link></p>
            <p style={para}><Link href="/ag/resources/what-is-a-farm-passport" style={cta}>Read what a Farm Passport is</Link></p>
          </section>

          <p style={fineprint}>General information only, not lending or financial advice. Each lender and program sets its own documentation requirements; ask yours for its current list.</p>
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
