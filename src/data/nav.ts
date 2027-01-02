// Site navigation, used by the desktop header, the mobile menu and the footer.
// Add a page here when it should appear in the menus; every href must exist.
export interface NavLink { title: string; href: string }
export interface NavGroup { label: string; links: NavLink[] }

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Best Mattresses',
    links: [
      { title: 'Top Rated Mattresses of 2026', href: '/top-rated-mattresses/' },
      { title: 'Best Mattress for Back Pain', href: '/best-mattress-for-back-pain/' },
      { title: 'Best Firm Mattress', href: '/best-firm-mattress/' },
      { title: 'Best Mattress for Heavy People', href: '/best-mattress-for-heavy-people/' },
      { title: 'Best Pillow Top Mattress', href: '/best-pillow-top-mattress/' },
      { title: 'Best King Size Mattress', href: '/best-king-size-mattress/' },
      { title: 'Best Queen Size Mattress', href: '/best-queen-size-mattress/' },
      { title: 'Best Hybrid Mattress', href: '/best-hybrid-mattress/' },
      { title: 'Best Mattress for Stomach Sleepers', href: '/best-mattress-for-stomach-sleepers/' },
      { title: 'Best Twin Mattress', href: '/best-twin-mattress/' },
      { title: 'Best Memory Foam Mattress', href: '/best-memory-foam-mattress/' },
      { title: 'Best RV Mattress', href: '/best-rv-mattress/' },
      { title: 'Best Cooling Mattress', href: '/best-cooling-mattress/' },
      { title: 'Best Mattress for Seniors', href: '/best-mattress-for-seniors/' },
      { title: 'Best Mattress for Side Sleepers', href: '/best-mattress-for-side-sleepers/' },
      { title: 'Best Mattress Topper', href: '/best-mattress-topper/' },
      { title: 'Best Mattress Topper for Back Pain', href: '/best-mattress-topper-for-back-pain/' },
      { title: 'Best Mattress Topper for Side Sleepers', href: '/best-mattress-topper-for-side-sleepers/' },
      { title: 'Best Pillow for Side Sleepers', href: '/best-pillow-for-side-sleepers/' },
      { title: 'Best Body Pillow', href: '/best-body-pillow/' },
      { title: 'Best Pillow for Stomach Sleepers', href: '/best-pillow-for-stomach-sleepers/' },
      { title: 'Best Pillow for Back Sleepers', href: '/best-pillow-for-back-sleepers/' },
      { title: 'Best Pillow for Neck Pain', href: '/best-pillow-for-neck-pain/' },
      { title: 'Best Bed Sheets', href: '/best-bed-sheets/' },
      { title: 'Best Weighted Blankets', href: '/best-weighted-blankets/' },
      { title: 'Best Heated Mattress Pad', href: '/best-heated-mattress-pad/' },
      { title: 'Best Adjustable Beds', href: '/best-adjustable-beds/' },
    ],
  },
  {
    label: 'Buying Guides',
    links: [
      { title: 'Mattress Sizes and Dimensions', href: '/mattress-sizes/' },
      { title: 'How Much Does a Mattress Cost?', href: '/how-much-does-a-mattress-cost/' },
    ],
  },
];
