import { ArrowUpRight } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import { CONTACT_EMAIL, DISCO_LINKS, DREAMWORKS_PDF_URL } from '@/data/catalogData';
import BrandLogo from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Catalog', id: 'catalog' },
  { label: 'Artists', id: 'artists' },
  { label: 'Sync', id: 'supervisors' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-white/10 text-white/75 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-white/10">
          {/* Brand Logo & Email */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('hero')}
              className="group inline-flex text-left focus:outline-none flex-shrink-0"
              aria-label="Perfect Pitch Foreva home"
            >
              <BrandLogo variant="header" />
            </button>
            <div className="space-y-0.5 text-xs">
              <p className="font-semibold text-white">Perfect Pitch Foreva Publishing LLC</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#E4A83A] hover:underline block"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="text-white/55">
                Ray Tyus (702) 806-5405 &bull; Brence Skinner (469) 279-0335
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-white/75 hover:text-[#E4A83A] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Legal & Direct DISCO / PDF Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>&copy; 2026 Perfect Pitch Foreva Publishing LLC. 100% Human-Made Music. We own our masters.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={DISCO_LINKS.musicSelection}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 hover:text-[#E4A83A]"
            >
              <span>DISCO Catalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={DREAMWORKS_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/80 hover:text-[#E4A83A]"
            >
              <span>Sync Pitch Deck (PDF)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
