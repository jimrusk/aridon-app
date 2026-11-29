import type { MetadataRoute } from 'next';
import { getStoreContext } from '../lib/storefront';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://aridon-v02.vercel.app').replace(/\/$/, '');
  const now = new Date();
  const core: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/crossroads`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/analyze-business`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/ai-visibility`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/investor-signal`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/business-os/proof`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/grid-intelligence`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/shop`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/sentinel-demo`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/sentinel-pilot`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/sentinel`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/farm-debt-interest-relief-act`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/ag`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/ag/finance`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/ag/funding`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/ag/intelligence`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/ag/farm-passport`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/ag/snapshot`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/ag/resources/fsa-loan-records-checklist`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ag/resources/schedule-f-ranch-record-keeping`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ag/resources/what-is-a-farm-passport`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ag/resources/cost-per-head-cow-calf`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ag/resources/regenerative-grazing-records-lenders`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ag/regenerative`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/regenerative/impact`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/regenerative/underwriting`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/market-opportunities`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/meat-processing`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/trust`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/resilience`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/rancher-network`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/rancher-network/proposal`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/rancher-network/range`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/app`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/ag/install`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/farmer-start`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/farm-to-health`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/governance`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/greenhouse`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/need-card`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/soilscan`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/regen`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/standards`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/standards/purpose-pledge`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/standards/rainforest-alliance`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/rd`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/rd/center`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/rd/fslc`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/rd/awg-gen4`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/finance/capital-fit`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/ag/finance/capital-fit/sba`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/finance/capital-fit/rfsi-risk-graph`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/finance/capital-fit/farm-to-portfolio`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/finance/capital-fit/v2`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/ag/finance/capital-fit/v2/stc-current`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/finance/farm-ownership`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/ag/pilot/s3`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/ag/pilot/s3/company`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];

  try {
    const store = await getStoreContext();
    const categories: MetadataRoute.Sitemap = store.categories.map((category) => ({
      url: `${base}/shop/${category.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.8,
    }));
    const products: MetadataRoute.Sitemap = store.products.map((product) => ({
      url: `${base}/shop/product/${product.slug}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    }));
    return [...core, ...categories, ...products];
  } catch {
    return core;
  }
}
