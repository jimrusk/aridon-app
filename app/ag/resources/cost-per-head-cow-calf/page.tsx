import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cost Per Head Explained: What a Cow Actually Costs a Cow-Calf Ranch | Aridon Ag',
  description: 'Cost per head is the number that tells a cow-calf ranch its breakeven calf price. The full cost buckets, a worked example, the costs ranchers most often forget, and how cost per calf weaned changes the picture.',
};

const buckets = [
  ['Feed and hay', 'Purchased feed, hay you bought, and the real cost of hay you raised yourself. Usually the biggest bucket.'],
  ['Land and pasture', 'Lease payments, or the ownership cost of the land the cows run on. Free land on paper is how ranches fool themselves.'],
  ['Health and breeding', 'Veterinary work, medicine, mineral and salt, pregnancy checking, and the bull battery: purchase price spread over the calves a bull actually produces, minus his salvage value.'],
  ['Labor', 'Hired help, and your own hours at an honest rate. Unpaid family labor is still a cost; it is just paid in a different currency.'],
  ['Fuel, repairs, and equipment', 'Fuel, tires, repairs, and depreciation on trucks, tractors, trailers, and fences.'],
  ['Interest, taxes, and insurance', 'Interest on operating and cattle loans, property taxes, and insurance premiums.'],
  ['Marketing and trucking', 'Sale commissions, brand inspection, and hauling to market.'],
];

export default function CostPerHead() {
  return (
    <main style={page}>
      <article style={shell}>
        <header>
          <div style={eyebrow}>ARIDON AG · RANCH RESOURCES</div>
          <h1 style={h1}>Cost per head: what a cow actually costs you</h1>
          <p style={lede}>Cost per head is simple to say and hard to do honestly: add up everything it costs to run the cow herd for a year, then divide. The result is the number that tells you your breakeven calf price, whether a lease is worth signing, and which cows are earning their keep. Most ranch arguments about profitability are really arguments about which costs got left out.</p>
        </header>

        <div style={body}>
          <section style={block}>
            <h2 style={h2}>The full cost buckets</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              {buckets.map(([t, x]) => (
                <div key={t}><h3 style={h3}>{t}</h3><p style={para}>{x}</p></div>
              ))}
            </div>
          </section>

          <section style={block}>
            <h2 style={h2}>A worked example</h2>
            <p style={para}>These numbers are an illustration, not a benchmark. Say a 100-cow ranch adds up a full year of cow costs and lands at $92,000. That is $920 per cow carried. If 88 of those cows wean a calf, the cost per calf weaned is about $1,045. If those calves average 550 pounds at weaning, the ranch needs roughly $1.90 per pound just to break even on the cow herd, before any return to the owner.</p>
            <p style={para}>Run your own three numbers the same way: total cow cost, cost per cow, cost per calf weaned, and cost per pound weaned. The last one is the one to compare against the market.</p>
          </section>

          <section style={block}>
            <h2 style={h2}>Why cost per calf weaned beats cost per cow</h2>
            <p style={para}>Two ranches can carry cows at the same cost and end in different places. Pregnancy rate and weaning rate decide how many calves share the bill. A cow that eats all year and weans nothing is the most expensive animal on the place, and she hides inside a cost-per-cow average. Cost per calf weaned drags her into the open, which is why it is the better number for culling, breeding, and stocking decisions.</p>
          </section>

          <section style={block}>
            <h2 style={h2}>The costs most often forgotten</h2>
            <p style={para}>Land, because it feels free when you own it. Your own labor, because nobody writes you a check. Bull depreciation, because the check was written years ago. Death loss, because the cow that died still ate until she did. And interest, because it arrives quietly inside other payments. Leave any of them out and the ranch looks profitable right up until it needs to borrow.</p>
          </section>

          <section style={note}>
            <h2 style={h2}>How Aridon Ag fits</h2>
            <p style={para}>Aridon Ag Finance OS tracks ranch books by enterprise, so cost per head and cost per calf weaned come out of records you already keep for taxes and lenders. Aridon Ag is free for ranchers. Always.</p>
            <p style={para}><Link href="/ag/finance" style={cta}>See ranch financial management in Aridon Ag</Link></p>
            <p style={para}><Link href="/ag/resources/schedule-f-ranch-record-keeping" style={cta}>Read the Schedule F record keeping guide</Link></p>
          </section>

          <p style={fineprint}>General information only, not financial advice. The example figures are illustrative; your costs, herd, and country will differ.</p>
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
