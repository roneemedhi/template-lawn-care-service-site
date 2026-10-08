import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const LINKS = [
  { label: 'Plans', href: '#plans' },
  { label: 'Quote', href: '#quote' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur-md'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" aria-label="Mow Problems home" className="transition-opacity hover:opacity-80">
          <Logo className="text-base sm:text-lg" dark={!scrolled} />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="#book"
            className={`inline-flex items-center rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
              scrolled
                ? 'bg-pine text-white hover:bg-pine-dark'
                : 'bg-white text-charcoal hover:shadow-lifted'
            }`}
          >
            Book now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`rounded-lg p-2 lg:hidden ${
            scrolled ? 'text-charcoal hover:bg-charcoal/5' : 'text-white hover:bg-white/10'
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-charcoal/[0.06] bg-white px-4 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-base font-semibold text-charcoal hover:bg-offwhite"
              >
                {link.label}
              </a>
            ))}
            <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Book now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
