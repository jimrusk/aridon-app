import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Ranch Record Keeping for Taxes: The Schedule F Records to Keep All Year | Aridon Ag',
  description: 'Schedule F is where a ranch reports profit or loss from farming. The records to keep all year, income, expenses, raised versus purchased livestock, depreciation and inventories, so tax time is a summary instead of a reconstruction.',
};

const income = [
  'Calf and cattle sales: date, head count, weight, price, and buyer. Keep sale barn receipts and settlement sheets; they carry most of this already.',
  'Cull cow and bull sales, kept separate from calf sales. They answer different questions at tax time and at culling time.',
  'Livestock you bought for resale, tracked apart from livestock you raised. Purchased animals carry a cost basis that raised animals do not, and Schedule F treats the two differently.',
  'Other ranch income: hay or crop sales, hunting or fishing leases, custom grazing or work, government program payments, and cooperative distributions.',
];

const expenses = [
  'Feed, hay, mineral, and salt, with receipts. Usually the largest expense block on a cow-calf ranch.',
  'Fuel, oil, and gasoline, plus vehicle and equipment repairs and maintenance.',
  'Veterinary care, breeding fees, and livestock medicines.',
  'Fertilizer, lime, seed, and chemicals for pastures and hay ground.',
  'Hired labor, contract labor, and custom hire.',
  'Rent and lease payments for land, pasture, and equipment.',
  'Freight and trucking, livestock hauling included.',
  'Property taxes, insurance, and utilities for the operation.',
  'Depreciation records for equipment, vehicles, fences, and buildings. Depreciation runs on Form 4562 and needs purchase dates and prices, which are nearly impossible to rebuild later.',
];

export default function ScheduleFRecordKeeping() {
  return (
    <main style={page}>
      <article style={shell}>
        <header>
          <div style={eyebrow}>ARIDON AG · RANCH RESOURCES</div>
          <h1 style={h1}>Ranch record keeping for taxes: the Schedule F records to keep all year</h1>
          <p style={lede}>Schedule F, Profit or Loss From Farming, is the form where most ranchers report their operation to the IRS. It is not complicated. What makes tax season hard is not the form; it is arriving in January with a year of ranching stored in a glove box. These are the records that feed Schedule F, organized the way the form asks for them.</p>
        </header>

        <div style={body}>
          <section style={block}>
            <h2 style={h2}>Income records</h2>
            <ul style={list}>{income.map((x) => <li key={x} style={item}>{x}</li>)}</ul>
          </section>

          <section style={block}>
            <h2 style={h2}>Expense records</h2>
            <ul style={list}>{expenses.map((x) => <li key={x} style={item}>{x}</li>)}</ul>
          </section>

          <section style={block}>
            <h2 style={h2}>Counts and logs that pay off twice</h2>
            <p style={para}>Take a year-end inventory even if your tax method does not require one: cattle by class, hay on hand, feed and supplies in the barn. It takes an hour, it supports your numbers if anyone asks, and the same counts are what a lender wants for a balance sheet.</p>
            <p style={para}>Keep a simple vehicle and mileage log for ranch trucks. Keep breeding, calving, and weaning records with dates. Those production records are not on Schedule F, but they are the first thing FSA asks for in a loan file, and they explain the income numbers you did report.</p>
          </section>

          <section style={block}>
            <h2 style={h2}>The thirty-minute habit</h2>
            <p style={para}>Once a month, sit down for thirty minutes: file the receipts, enter the sales, note the counts. Twelve short sessions a year turn tax preparation into a summary of records you already trust, and they leave you with numbers you can run the ranch on in between: what a cow costs you, which enterprise pays, and where the leaks are.</p>
          </section>

          <section style={note}>
            <h2 style={h2}>How Aridon Ag fits</h2>
            <p style={para}>Aridon Ag Finance OS keeps ranch books, tax preparation workflows, and Schedule F-ready organization in one place, so the records above are gathered as the year happens. Aridon Ag is free for ranchers. Always.</p>
            <p style={para}><Link href="/ag/finance" style={cta}>See ranch financial management in Aridon Ag</Link></p>
            <p style={para}><Link href="/ag/resources/fsa-loan-records-checklist" style={cta}>Read the FSA loan records checklist</Link></p>
          </section>

          <p style={fineprint}>General information only, not tax advice. Filing positions depend on your operation and your tax method; a tax professional who knows ranching is worth the fee.</p>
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
const para = { margin: '0 0 10px', lineHeight: 1.65, color: '#3d4a41', fontSize: 17 } as const;
const list = { margin: 0, paddingLeft: 20, display: 'grid', gap: 9 } as const;
const item = { lineHeight: 1.6, color: '#3d4a41', fontSize: 17 } as const;
const cta = { color: '#163d2a', fontWeight: 950, textDecoration: 'underline', textUnderlineOffset: 3 } as const;
const fineprint = { color: '#6b746d', fontSize: 13, lineHeight: 1.55 } as const;
