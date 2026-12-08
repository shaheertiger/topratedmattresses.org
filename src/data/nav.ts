// Site navigation, used by the desktop header, the mobile menu and the footer.
// Add a page here when it should appear in the menus; every href must exist.
export interface NavLink { title: string; href: string }
export interface NavGroup { label: string; links: NavLink[] }

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Best Mattresses',
    links: [],
  },
  {
    label: 'Buying Guides',
    links: [],
  },
];
