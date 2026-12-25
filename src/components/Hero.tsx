import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Star, ExternalLink } from 'lucide-react';
import { HERO_COVERS, DISCO_LINKS } from '@/data/catalogData';
import { scrollToSection } from '@/lib/utils';
import AutoPlayVideo from './AutoPlayVideo';

type HeroProps = {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onSelectBriefTrack: (trackName: string) => void;
};

export default function Hero({ isPlayingMusic, onToggleMusic, onSelectBriefTrack }: HeroProps) {
  const [activeCoverIdx, setActiveCoverIdx] = useState(0);

  // Rotate smoothly through the 3 moving California covers (Los Angeles, Ocean, PCH Drive)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCoverIdx((prev) => (prev + 1) % HERO_COVERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[86vh] w-full overflow-hidden bg-[#171411] flex flex-col justify-between"
    >
      {/* 3 Rotating Moving California Video Covers */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_COVERS.map((cover, idx) => {
          const isActive = idx === activeCoverIdx;
          return (
            <AutoPlayVideo
              key={cover.id}
              src={cover.videoSrc}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Editorial left-to-right warm dark scrim so text stays crystal clear while California shines on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110E]/92 via-[#14110E]/75 to-[#14110E]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14110E] via-transparent to-[#14110E]/35" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-2xl space-y-5"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center rounded-md border border-white/25 bg-[#171411]/65 px-3 py-1 backdrop-blur-md">
            <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4A83A]">
              MUSIC LICENSING &nbsp;|&nbsp; SYNC OPPORTUNITIES
            </span>
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.04]">
            Songs that find <br />
            their <em className="italic text-[#E4A83A] font-semibold">scene.</em>
          </h1>

          {/* Signature Anthems Lead */}
          <p className="text-lg sm:text-xl font-medium text-white/95 leading-snug max-w-xl">
            The home of &ldquo;Welcome To L.A.,&rdquo; &ldquo;Move To California&rdquo; and
            &ldquo;Big Texas&rdquo; — signature anthems of Los Angeles, California and the American West.
          </p>

          {/* Publisher Summary */}
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
            Perfect Pitch Foreva Publishing — led by Founder / President Ray Tyus — licenses original
            music for film, television, advertising, sports, and animation. We own the masters to our
            recordings, so licensing is flexible and efficient. Home to the signature anthem &ldquo;L.A.&rdquo;
            and a multi-genre DISCO catalog.
          </p>

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={DISCO_LINKS.musicSelection}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E4A83A] px-5 py-3 text-sm font-bold text-[#171411] shadow-lg shadow-black/30 transition-all hover:bg-[#f0b94f] hover:-translate-y-0.5 active:scale-95"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Listen on DISCO</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" />
            </a>

            <button
              onClick={() => scrollToSection('catalog')}
              className="inline-flex items-center rounded-lg border border-white/30 bg-[#171411]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/60 hover:bg-[#171411]/90 hover:-translate-y-0.5"
            >
              Browse the Catalog
            </button>

            <button
              onClick={() => onSelectBriefTrack('Custom Sync Brief — Production Licensing')}
              className="inline-flex items-center rounded-lg border border-white/30 bg-[#171411]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#E4A83A] hover:text-[#E4A83A] hover:-translate-y-0.5"
            >
              License for Your Production
            </button>
          </div>

          {/* Tap for Music Pill */}
          <div className="pt-1">
            <button
              onClick={onToggleMusic}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E4A83A] px-5 py-2.5 text-sm font-bold text-[#171411] shadow-xl shadow-[#E4A83A]/25 transition-all hover:bg-[#f0b94f] hover:scale-[1.02] active:scale-95"
            >
              {isPlayingMusic ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
              <span>
                {isPlayingMusic
                  ? 'Pause music — "Move To California"'
                  : 'Tap for music — "Move To California"'}
              </span>
            </button>
          </div>

          {/* 100% Human-Made Music Badge */}
          <div className="inline-flex items-start sm:items-center gap-2 rounded-lg border border-[#E4A83A]/40 bg-[#171411]/80 px-4 py-2.5 text-xs sm:text-sm text-white/90 backdrop-blur-md">
            <Star className="h-4 w-4 text-[#E4A83A] fill-[#E4A83A] flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#E4A83A]">100% Human-Made Music</strong> — written, performed
              &amp; produced by real artists. No AI generation.
            </span>
          </div>

          {/* Founder Line */}
          <p className="text-xs sm:text-sm text-white/75 font-medium pt-1">
            Founded by Ray Tyus &nbsp;&bull;&nbsp; Brence Skinner — Co-Owner &amp; Music Producer
          </p>
        </motion.div>
      </div>

      {/* Bottom Category Strip & Cover Switcher */}
      <div className="relative z-10 border-t border-white/15 bg-[#14110E]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            <span>FILM</span>
            <span>TELEVISION</span>
            <span>ADVERTISING</span>
            <span>SPORTS</span>
            <span className="text-[#E4A83A]">WE OWN OUR MASTERS</span>
          </div>

          {/* Moving Cover Selector Pills */}
          <div className="flex items-center gap-1.5">
            {HERO_COVERS.map((cover, idx) => (
              <button
                key={cover.id}
                onClick={() => setActiveCoverIdx(idx)}
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-all ${
                  idx === activeCoverIdx
                    ? 'bg-[#E4A83A] text-[#171411]'
                    : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                }`}
              >
                {cover.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
