// The home page's ranked picks, one per kind of sleeper. Each entry reuses the id,
// wording and pros/cons of the same product in its buyer's guide (named in `guide`),
// so the home page and the guides never disagree, and amazonLink() resolves the
// product's verified ASIN from product-asins.json by id.
export interface HomePick {
  id: string;
  name: string;
  badge: string;
  category: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  bottomLine: string;
  guide: { title: string; url: string };
}

export const HOME_PICKS: HomePick[] = [
  {
    id: 'nectar-classic',
    name: 'Nectar Classic Memory Foam Mattress',
    badge: 'Best Overall',
    category: 'All-Foam, Medium-Firm, 365-Night Trial',
    bestFor: 'Back and combination sleepers, couples, anyone who wants the longest trial',
    pros: [
      'Medium-firm feel that suits back sleepers and most combination sleepers',
      'One of the longest home trials sold: 365 nights, per Nectar',
      "Nectar's Forever Warranty for as long as you own the mattress",
    ],
    cons: ['Sleeps warmer than a hybrid with coils', 'Memory foam sinks slowly for people who change position a lot'],
    bottomLine: 'The safest single mattress to buy: a medium-firm memory foam bed with a full-year trial and a lifetime warranty.',
    guide: { title: 'Top Rated Mattresses of 2026', url: '/top-rated-mattresses/' },
  },
  {
    id: 'helix-midnight-side',
    name: 'Helix Midnight Hybrid Mattress',
    badge: 'Best for Side Sleepers',
    category: 'Hybrid, Medium Feel, Pocketed Coils',
    bestFor: 'Side sleepers with sore shoulders or hips',
    pros: [
      'Designed by Helix specifically for side sleepers',
      'Foam layers let the shoulder and hip sink in',
      'Pocketed coils hold up the waist so the spine stays straight',
    ],
    cons: ['Too soft for most stomach sleepers', 'Heavy to move'],
    bottomLine: 'The best all-round mattress for side sleepers: pressure relief at the shoulder and hip over coil support that keeps the spine level.',
    guide: { title: 'Best Mattress for Side Sleepers', url: '/best-mattress-for-side-sleepers/' },
  },
  {
    id: 'casper-original-hybrid-back',
    name: 'Casper Original Hybrid Mattress',
    badge: 'Best for Back Pain',
    category: 'Hybrid, Zoned Support, Medium Feel',
    bestFor: 'Back and combination sleepers who wake up stiff',
    pros: [
      'Zoned support: firmer under the hips and lower back, softer at the shoulders, per Casper',
      'Medium feel keeps the lower back supported without hard pressure points',
      'Pocketed coils add support, airflow and edge strength',
    ],
    cons: ['Costs more than the all-foam version', 'Heavier stomach sleepers may want firmer'],
    bottomLine: 'Zoned support built into a medium hybrid: the most direct design answer to lower back pain for back and combination sleepers.',
    guide: { title: 'Best Mattress for Back Pain', url: '/best-mattress-for-back-pain/' },
  },
  {
    id: 'purple-mattress',
    name: 'Purple Mattress',
    badge: 'Best for Hot Sleepers',
    category: 'GelFlex Grid Over Foam, Medium-Firm Feel',
    bestFor: 'Hot sleepers and anyone who hates the stuck feeling of memory foam',
    pros: [
      "Purple's elastic polymer grid relieves pressure without the slow sink of memory foam",
      'Open grid design lets air move, so it sleeps cool',
      'Responsive: easy to change positions on',
    ],
    cons: ['The grid feel is unusual and takes getting used to', 'Not the best motion isolation'],
    bottomLine: 'A cool, bouncy alternative to memory foam that still relieves pressure.',
    guide: { title: 'Top Rated Mattresses of 2026', url: '/top-rated-mattresses/' },
  },
  {
    id: 'tuft-and-needle-original',
    name: 'Tuft & Needle Original Mattress',
    badge: 'Best for Stomach Sleepers',
    category: 'All-Foam, Medium-Firm, Adaptive Foam',
    bestFor: 'Stomach and back sleepers on a sensible budget',
    pros: [
      'Medium-firm feel that keeps the hips up for stomach and back sleepers',
      'Adaptive foam responds faster than traditional memory foam',
      'Usually one of the lower-priced name-brand mattresses',
    ],
    cons: ['Too firm for many side sleepers', 'Thinner than most mattresses here'],
    bottomLine: 'A firmer, simpler foam mattress that keeps stomach and back sleepers aligned, at a fair price.',
    guide: { title: 'Top Rated Mattresses of 2026', url: '/top-rated-mattresses/' },
  },
  {
    id: 'brooklyn-bedding-signature-firm',
    name: 'Brooklyn Bedding Signature Hybrid (Firm)',
    badge: 'Best for Heavier People',
    category: 'Hybrid, Firm, Pocketed Coils',
    bestFor: 'Back and stomach sleepers over about 230 pounds',
    pros: [
      'Firm option keeps the hips from sinking for heavier and stomach sleepers',
      'Pocketed coil core for durable support',
      'Same model also sold in soft and medium',
    ],
    cons: ['Firm is too hard for most side sleepers', 'Fewer long-term owner reports than the biggest brands'],
    bottomLine: 'The firm hybrid for heavier back and stomach sleepers whose hips sink on softer beds.',
    guide: { title: 'Best Mattress for Back Pain', url: '/best-mattress-for-back-pain/' },
  },
  {
    id: 'zinus-green-tea',
    name: 'Zinus Green Tea Memory Foam Mattress (12 inch)',
    badge: 'Best Budget',
    category: 'All-Foam, Budget, Several Thicknesses',
    bestFor: 'Guest rooms, kids’ rooms and tight budgets',
    pros: [
      'One of the lowest-priced full-size mattresses sold',
      'Sold in several thicknesses: thicker versions are softer',
      'CertiPUR-US certified foams, per Zinus',
    ],
    cons: ['Lower-density foams wear faster than premium beds', 'Sleeps warm'],
    bottomLine: 'Fine for a guest room, a child’s bed or a tight budget, but not built to last a decade.',
    guide: { title: 'Top Rated Mattresses of 2026', url: '/top-rated-mattresses/' },
  },
];
