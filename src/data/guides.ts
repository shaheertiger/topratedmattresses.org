// Every published guide, by section. The home page and /best-of/ are built from this
// list, so a new page only needs one entry here (plus nav.ts if it belongs in the menu).
export interface Guide { title: string; description: string; badge: string; url: string }
export interface GuideSection { name: string; id: string; guides: Guide[] }

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    name: 'Best Mattresses',
    id: 'best-mattresses',
    guides: [],
  },
  {
    name: 'Mattress Buying Guides',
    id: 'buying-guides',
    guides: [],
  },
];

export const ALL_GUIDES = GUIDE_SECTIONS.flatMap((s) => s.guides);
