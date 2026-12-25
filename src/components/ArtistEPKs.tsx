import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { CONTACT_EMAIL, DISCO_LINKS } from '@/data/catalogData';

type ArtistEPKsProps = {
  onRequestArtist: (artistPackage: string) => void;
};

type EpkSheet = {
  id: string;
  name: string;
  imageSrc: string;
  listenLabel: string;
  listenUrl: string;
  secondaryLabel: string;
  secondaryUrl: string;
  licensePackage: string;
};

const EPK_SHEETS: EpkSheet[] = [
  {
    id: 'braedn-lance',
    name: 'Braedn Lance — Official EPK',
    imageSrc: '/media/braedn-lance-epk.jpg',
    listenLabel: 'Listen — "Big Texas"',
    listenUrl: DISCO_LINKS.bigTexas,
    secondaryLabel: 'DISCO Catalog',
    secondaryUrl: DISCO_LINKS.musicSelection,
    licensePackage: 'Braedn Lance — "Big Texas" / Sync Licensing',
  },
  {
    id: 'manuel-love',
    name: 'Manuel Love — Sync Licensing One-Sheet',
    imageSrc: '/media/manuel-love-epk.jpg',
    listenLabel: 'Listen — RODIO EP / Latin',
    listenUrl: DISCO_LINKS.manuelLove,
    secondaryLabel: 'DISCO Catalog',
    secondaryUrl: DISCO_LINKS.musicSelection,
    licensePackage: 'Manuel Love — RODIO EP / Latin Urban Sync',
  },
];

export default function ArtistEPKs({ onRequestArtist }: ArtistEPKsProps) {
  const [zoomedSheet, setZoomedSheet] = useState<EpkSheet | null>(null);

  return (
    <section id="artists" className="relative z-10 bg-sky-section pb-16 sm:pb-24 text-[#1A1714]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-8 sm:mb-10"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
            FEATURED ARTISTS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
            Artist EPKs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#23201C] leading-relaxed">
            Two Perfect Pitch artists ready for sync, stages, and screens — with music, momentum,
            and masters controlled for fast, flexible licensing.
          </p>
        </motion.div>

        {/* Side-by-side Official Artist EPK Posters */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          {EPK_SHEETS.map((sheet, idx) => (
            <motion.article
              key={sheet.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="overflow-hidden rounded-2xl bg-white shadow-lg border border-white/90 transition-shadow duration-300 hover:shadow-2xl flex flex-col"
            >
              {/* Official EPK Poster Image (clickable to view fullscreen) */}
              <button
                type="button"
                onClick={() => setZoomedSheet(sheet)}
                className="group relative block w-full overflow-hidden bg-white text-left focus:outline-none"
                aria-label={`View full size ${sheet.name}`}
              >
                <img
                  src={sheet.imageSrc}
                  alt={sheet.name}
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#171411]/80 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#E4A83A]" />
                  <span>View Full Sheet</span>
                </span>
              </button>

              {/* Interactive Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE7DF] bg-[#FAF8F4] px-5 py-4 text-xs">
                <div className="flex flex-wrap items-center gap-4 font-bold text-[#C83E2B]">
                  <a
                    href={sheet.listenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>&#9654; {sheet.listenLabel}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={sheet.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1A4B7C] hover:underline"
                  >
                    <span>{sheet.secondaryLabel}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hidden sm:inline text-[#6B635B] hover:text-[#171411] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    onClick={() => onRequestArtist(sheet.licensePackage)}
                    className="rounded-lg bg-[#171411] px-3.5 py-2 font-semibold text-white transition-colors hover:bg-[#E4A83A] hover:text-[#171411]"
                  >
                    License Artist →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal for EPK Inspection */}
      <AnimatePresence>
        {zoomedSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedSheet(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] max-w-3xl overflow-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomedSheet(null)}
                aria-label="Close EPK preview"
                className="sticky top-3 float-right mr-3 mt-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#171411] text-white shadow-lg hover:bg-[#E4A83A] hover:text-[#171411]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={zoomedSheet.imageSrc}
                alt={zoomedSheet.name}
                className="w-full h-auto block"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
