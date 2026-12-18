import { useEffect, useState } from 'react';
import { Menu, X, Volume2, Pause } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Catalog', id: 'catalog' },
  { label: 'Artists', id: 'artists' },
  { label: 'Sync', id: 'supervisors' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

type HeaderProps = {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
};

export default function Header({ isPlayingMusic, onToggleMusic }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 24;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'glass-nav-dark py-2 shadow-xl'
          : 'bg-[#171411]/95 backdrop-blur-md py-2.5 border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Animated Brand Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          className="group flex items-center text-left focus:outline-none flex-shrink-0"
          aria-label="Perfect Pitch Foreva home"
        >
          <BrandLogo variant="header" />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-sm font-medium text-white/80 transition-colors hover:text-[#E4A83A]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={onToggleMusic}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
              isPlayingMusic
                ? 'bg-[#E4A83A] text-[#171411] shadow-md shadow-[#E4A83A]/30'
                : 'border border-[#E4A83A]/50 bg-[#E4A83A]/15 text-[#F6C86E] hover:bg-[#E4A83A] hover:text-[#171411]'
            }`}
            aria-label={isPlayingMusic ? 'Pause music' : 'Play Move To California'}
          >
            {isPlayingMusic ? <Pause className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{isPlayingMusic ? 'Playing' : 'Listen'}</span>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="hidden md:inline-flex items-center rounded-lg bg-[#E4A83A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#171411] shadow-md transition-all hover:bg-[#f0b94f] active:scale-95"
          >
            Start a Brief
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden transition-colors hover:bg-white/15"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#171411]/98 px-5 py-5 backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="rounded-lg px-3 py-2.5 text-left text-base font-medium text-white/90 hover:bg-white/10 hover:text-[#E4A83A] transition-colors"
              >
                {item.label}
              </button>
            ))}

            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  onToggleMusic();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#E4A83A]/50 bg-[#E4A83A]/15 py-2.5 text-xs font-bold text-[#F6C86E]"
              >
                {isPlayingMusic ? <Pause className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span>{isPlayingMusic ? 'Pause — "Move To California"' : 'Tap for music — "Move To California"'}</span>
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full rounded-lg bg-[#E4A83A] py-3 text-xs font-bold uppercase tracking-wider text-[#171411]"
              >
                Build Your Licensing Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
