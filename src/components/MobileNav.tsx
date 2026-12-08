import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

import type { NavGroup } from '../data/nav';

export default function MobileNav({ groups = [] }: { groups?: NavGroup[] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const close = () => setIsMenuOpen(false);

  // Close on Escape and lock body scroll while the menu is open
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsMenuOpen((v) => !v)}
        className="text-gray-600 relative z-50"
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isMenuOpen && (
        <>
          {/* Backdrop — tap outside to close */}
          <div
            className="fixed inset-0 top-16 bg-black/40 z-40"
            onClick={close}
            aria-hidden="true"
          />

          {/* Panel — anchored under the sticky 4rem header, scrolls if tall */}
          <div className="fixed top-16 inset-x-0 z-50 bg-white border-b border-gray-200 py-4 px-6 shadow-md max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain">
            <nav className="flex flex-col space-y-4">
              <a href="/" onClick={close} className="text-left text-lg font-semibold py-2">Home</a>
              <a href="/best-of/" onClick={close} className="text-left text-lg font-semibold py-2">All Guides</a>
              {groups.filter((g) => g.links.length).map((g) => (
                <div key={g.label} className="border-t pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{g.label}</p>
                  {g.links.map((l) => (
                    <a key={l.href} href={l.href} onClick={close} className="block py-2 text-base font-semibold text-gray-900 no-underline">{l.title}</a>
                  ))}
                </div>
              ))}
              <a href="/about/" onClick={close} className="text-left text-lg font-semibold py-2 border-t pt-4">About</a>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
