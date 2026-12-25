import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Star, ExternalLink } from 'lucide-react';
import {
  CATALOG_ITEMS,
  DISCO_CATALOG_GRID,
  type CatalogCategory,
} from '@/data/catalogData';
import AutoPlayVideo from './AutoPlayVideo';

const CATEGORIES: CatalogCategory[] = [
  'All',
  'Los Angeles',
  'Animation & Family',
  'For Supervisors',
];

type MusicCatalogProps = {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  onRequestTrack: (trackName: string) => void;
};

export default function MusicCatalog({
  isPlayingMusic,
  onToggleMusic,
  onRequestTrack,
}: MusicCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="catalog" className="relative z-10 bg-sky-section py-16 sm:py-24 text-[#1A1714]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
            FEATURED CATALOG
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
            Start with the signature songs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#23201C] leading-relaxed">
            A selection from the catalog we&apos;re pitching right now. Filter by what your
            production needs, then send a brief — listening links and licensing terms follow from
            there.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#171411] text-white shadow-md scale-[1.02]'
                    : 'bg-white/90 text-[#1A1714] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2x2 Signature Catalog Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 2) * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md border border-white/80 transition-shadow duration-300 hover:shadow-xl"
            >
              {/* Card Media */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171411]">
                {item.mediaType === 'video' ? (
                  <AutoPlayVideo
                    src={item.mediaSrc}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={item.mediaSrc}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}

                {item.id === 'film-tv-samplers' && (
                  <button
                    onClick={onToggleMusic}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-[#E4A83A] px-4 py-2 text-xs font-bold text-[#171411] shadow-lg transition-all hover:bg-[#f0b94f] active:scale-95"
                  >
                    {isPlayingMusic ? (
                      <Pause className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    )}
                    <span>
                      {isPlayingMusic
                        ? 'Pause — "Move To California"'
                        : 'Tap for music — "Move To California"'}
                    </span>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A6F64]">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-[#F3EFE8] px-2 py-0.5 text-[#5A5147]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#171411]">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C8841E] mt-0.5">
                        {item.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-[#4A453F] leading-relaxed">{item.description}</p>
                </div>

                <div className="space-y-3 pt-1">
                  {/* Embedded Audio Player for Anthems */}
                  {item.audioSrc && item.audioLabel && (
                    <div className="rounded-xl border border-[#E5DFD5] bg-[#FAF8F4] p-3 space-y-2">
                      <p className="text-xs font-semibold text-[#171411] truncate">
                        &#9654; {item.audioLabel}
                      </p>
                      <audio
                        controls
                        preload="none"
                        src={item.audioSrc}
                        className="w-full h-9"
                      />
                    </div>
                  )}

                  {/* Footer Action Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EEEAE2] text-xs font-semibold">
                    <a
                      href={item.listenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#C83E2B] hover:underline"
                    >
                      <span>&#9654; {item.listenLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <button
                      onClick={() => onRequestTrack(item.requestPackageName)}
                      className="text-[#171411] hover:text-[#C8841E] transition-colors"
                    >
                      {item.requestLabel}
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 100% Human-Made Music Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-xl border border-[#E4A83A]/60 bg-[#FFFDF7] p-4 sm:p-5 shadow-sm flex items-start gap-3"
        >
          <Star className="h-5 w-5 text-[#E4A83A] fill-[#E4A83A] flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#2B2621] leading-relaxed">
            <strong className="font-bold text-[#171411]">
              100% Human-Made Music — No AI Generation.
            </strong>{' '}
            Every song in this catalog was written, performed &amp; produced by real humans — real
            artists, real musicians, real voices. Just like our one-stop licensing:{' '}
            <strong className="font-semibold text-[#171411]">we own our masters</strong>, so
            clearing a track is one direct conversation.
          </p>
        </motion.div>

        <p className="mt-5 text-xs sm:text-sm text-[#1E2A36]">
          Looking for something specific — a mood, an era, a lyric theme? Tell us the scene in the
          brief builder below and we&apos;ll answer with selections from the full catalog.
        </p>

        {/* Dark Espresso DISCO Catalog Panel */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-6 rounded-2xl bg-[#1C1814] p-6 sm:p-8 text-white shadow-xl border border-white/10"
        >
          <div className="mb-5">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Listen — DISCO Catalog
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-white/70">
              Direct listening links from our sync proposals. Genres include Hip-Hop,
              Country/Americana, Jazz, Film/TV Scores, and Latin/Spanish-language music.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {DISCO_CATALOG_GRID.map((entry) => (
              <a
                key={entry.label}
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3.5 transition-all hover:border-[#E4A83A]/70 hover:bg-white/[0.08] hover:translate-x-0.5"
              >
                <span className="text-xs sm:text-sm font-semibold text-white/95 group-hover:text-white">
                  {entry.label}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#E4A83A] flex-shrink-0">
                  <span>&#9654; Listen</span>
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
