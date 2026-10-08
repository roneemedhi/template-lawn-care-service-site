import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Logo } from './Logo';

const SERVICE_AREAS = [
  'Maple Heights',
  'Riverton',
  'Cedar Grove',
  'Fox Hollow',
  'Birchwood',
  'Old Mill District',
];

export function Footer() {
  return (
    <footer className="bg-charcoal pb-10 pt-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Logo className="text-base" dark />
            <p className="mt-5 max-w-xs leading-relaxed text-white/50">
              Mow problems. Just a great lawn. Weekly yard care without the contracts, the hassle,
              or the lost weekends.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#top"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.07] text-white/60 transition-all hover:bg-white/15 hover:text-white"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
              Contact
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-white/60">
              <li>
                <a href="tel:+15550142070" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0" />
                  (555) 014-2070
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@mowproblems.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  hello@mowproblems.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0" />
                Mon–Sat, 8am–6pm
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
              Service area
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5 text-white/60">
              {SERVICE_AREAS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white/40">
              Company
            </h3>
            <ul className="mt-5 flex flex-col gap-2.5 text-white/60">
              {[
                { label: 'Plans & pricing', href: '#plans' },
                { label: 'Instant quote', href: '#quote' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Book a mow', href: '#book' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-sm text-white/35 sm:flex-row">
          <p>© Mow Problems Lawn Co. All rights reserved.</p>
          <p>Mow problems. Just a great lawn.</p>
        </div>
      </div>
    </footer>
  );
}
