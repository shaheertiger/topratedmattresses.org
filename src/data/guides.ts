// Every published guide, by section. The home page and /best-of/ are built from this
// list, so a new page only needs one entry here (plus nav.ts if it belongs in the menu).
export interface Guide { title: string; description: string; badge: string; url: string }
export interface GuideSection { name: string; id: string; guides: Guide[] }

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    name: 'Best Mattresses',
    id: 'best-mattresses',
    guides: [
      { title: 'Top Rated Mattresses of 2026', description: 'Eight mattresses ranked on materials, firmness, trial length, warranty and owner reviews, with a pick for every sleeper and budget.', badge: '#1 Guide', url: '/top-rated-mattresses/' },
      { title: 'Best Mattress for Back Pain', description: 'Medium-firm and zoned-support mattresses that keep the spine neutral, and what the research says about firmness and back pain.', badge: "Buyer's Guide", url: '/best-mattress-for-back-pain/' },
      { title: 'Best Mattress for Side Sleepers', description: 'Softer, pressure-relieving mattresses that let the shoulder and hip sink in, matched to body weight.', badge: "Buyer's Guide", url: '/best-mattress-for-side-sleepers/' },
    ],
  },
  {
    name: 'Mattress Buying Guides',
    id: 'buying-guides',
    guides: [
      { title: 'Mattress Sizes and Dimensions', description: 'Every US mattress size in inches and centimeters, the room each one needs, and which size fits couples, kids and small bedrooms.', badge: 'Size Chart', url: '/mattress-sizes/' },
      { title: 'How Much Does a Mattress Cost?', description: 'Typical queen prices by type, from $300 foam to $2,500+ latex, what drives the price, and how to pay less.', badge: 'Cost Guide', url: '/how-much-does-a-mattress-cost/' },
    ],
  },
];

export const ALL_GUIDES = GUIDE_SECTIONS.flatMap((s) => s.guides);
