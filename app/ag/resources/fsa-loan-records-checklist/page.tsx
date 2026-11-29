import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'USDA FSA Loan Records Checklist: What to Gather Before You Apply | Aridon Ag',
  description: 'The records a USDA FSA farm ownership or operating loan application actually requires: three years of financial and production history, a current balance sheet, a creditor list, property records and more, in a plain checklist.',
};

const records = [
  ['The application itself', 'Form FSA-2001, Request for Direct Loan Assistance. Everything else on this list supports it.'],
  ['Three-year financial history', 'Form FSA-2002, plus your tax returns including Schedule F for the past three years, or for each year you have been farming if that is less.'],
  ['Three-year production history', 'Form FSA-2003: what the operation actually produced. Calves weaned, weights, hay cut, acres run. Reconstructed from memory is where most ranch applications slow down.'],
  ['A current balance sheet', 'What you own and what you owe, dated recently. For entity applicants FSA asks for a balance sheet not more than 90 days old, for the entity and for each member.'],
  ['A cash flow budget', 'A farm plan that shows how the loan gets repaid: expected income, operating costs, family living, and debt payments, month by month or season by season.'],
  ['A creditor list', 'Form FSA-2005: every lender and creditor, balances, and terms. Leaving one off does not help; FSA will find it and the file stops moving.'],
  ['Property owned and leased', 'Form FSA-2006, with legal descriptions of land you own or plan to buy, and copies of leases, contracts, and options on land you run on.'],
  ['Authorization to release information', 'Form FSA-2004, so FSA can verify income and records with third parties.'],
  ['Entity documents, if you apply as an entity', 'Articles of incorporation or organization, bylaws, partnership or operating agreements, a resolution authorizing the borrowing, and proof of good standing with the state.'],
  ['Verification of non-farm income', 'If your repayment plan leans on off-farm wages or other income, expect to document it with pay records or tax returns.'],
];

export default function FsaLoanRecordsChecklist() {
  return (
    <main style={page}>
      <article style={shell}>
        <header>
          <div style={eyebrow}>ARIDON AG · RANCH RESOURCES</div>
          <h1 style={h1}>USDA FSA loan records checklist: gather these before you apply</h1>
          <p style={lede}>USDA Farm Service Agency direct farm ownership and operating loans run on records. A complete application gets considered. An incomplete one waits while the loan officer asks for the same documents one at a time. This checklist follows the FSA farm loan handbook list of what a direct loan application needs, translated into ranch language.</p>
        </header>

        <div style={body}>
          {records.map(([t, x]) => (
            <section key={t} style={block}>
              <h2 style={h2}>{t}</h2>
              <p style={para}>{x}</p>
            </section>
          ))}

          <section style={block}>
            <h2 style={h2}>The habit that makes this easy</h2>
            <p style={para}>None of these documents is hard to produce if your records are current. All of them are painful if you start from a shoebox in the month you need the money. The ranchers who move through FSA fastest treat the balance sheet, the production history, and the creditor list as living documents they update every season, not paperwork they invent at application time.</p>
            <p style={para}>Keep the last three years of Schedule F returns, sale barn settlement sheets, breeding and weaning records, lease copies, and loan statements in one place. When a lender, FSA or otherwise, asks a question, the answer should be a document you already have.</p>
          </section>

          <section style={note}>
            <h2 style={h2}>How Aridon Ag fits</h2>
            <p style={para}>Aridon Ag Money &amp; Funding walks a ranch project from eligibility through evidence, application preparation, and status tracking, so the records above are assembled before a deadline is close. Aridon Ag is free for ranchers. Always.</p>
            <p style={para}><Link href="/ag/funding" style={cta}>See the Money &amp; Funding workflow</Link></p>
            <p style={para}><Link href="/ag/finance" style={cta}>See ranch financial management in Aridon Ag</Link></p>
          </section>

          <p style={fineprint}>Plain-language guide only, not lending or legal advice. FSA works from its current handbook and your local FSA office is the authority on your application. Form numbers and requirements can change; confirm the current list with your county FSA office before you file.</p>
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
const cta = { color: '#163d2a', fontWeight: 950, textDecoration: 'underline', textUnderlineOffset: 3 } as const;
const fineprint = { color: '#6b746d', fontSize: 13, lineHeight: 1.55 } as const;
