import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { DISCO_LINKS, LICENSING_STEPS } from '@/data/catalogData';
import AutoPlayVideo from './AutoPlayVideo';

type ProjectsAndProcessProps = {
  onSelectBriefTrack: (trackName: string) => void;
};

export default function ProjectsAndProcess({ onSelectBriefTrack }: ProjectsAndProcessProps) {
  return (
    <section id="projects" className="relative z-10 bg-sky-section py-16 sm:py-24 text-[#1A1714]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Card 1: Me And Mr Mouse — "The Socks Thief" */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-2xl bg-white shadow-md border border-white/80"
        >
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#FAF8F4] relative min-h-[260px]">
              <AutoPlayVideo
                src="/media/mr-mouse.mp4?slot=project"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#1A4B7C] block">
                  ANIMATED FAMILY-ADVENTURE PROJECT
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#171411]">
                  Me And Mr Mouse — &ldquo;The Socks Thief&rdquo;
                </h3>
                <p className="text-sm text-[#3A3631] leading-relaxed">
                  <strong className="text-[#171411]">
                    By S.A. Mutoff &bull; Illustrated by Luz Nicte Stoffer.
                  </strong>{' '}
                  Perfect Pitch represents a writer and creative developer with two illustrated
                  children&apos;s books that have strong animation potential.{' '}
                  <em>Me and Mr. Mouse</em> is being developed and pitched as an animated story —
                  with original songs, themes, and music packages presented in English and French
                  for international co-production partners.
                </p>

                <blockquote className="border-l-2 border-[#E4A83A] pl-4 py-1 text-sm italic text-[#524B43]">
                  &ldquo;I found the greatest treasure of all... you Daddy, you Mommy, you Mr.
                  Mouse... Our family, always and forever.&rdquo;
                </blockquote>

                <p className="text-xs sm:text-sm text-[#4A453F] leading-relaxed">
                  Our animation pitch includes original songs for animated features and series, film
                  and TV score collections, vocals and instrumentals for character-driven
                  storytelling — across kids, family, pop, hip-hop, R&amp;B, country, Latin, and
                  jazz — plus custom songwriting and scoring collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#ECE7DF] text-xs font-semibold">
                <a
                  href={DISCO_LINKS.additionalGenres}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C83E2B] hover:underline"
                >
                  <span>&#9654; Listen — Animation &amp; Family Selections</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <button
                  onClick={() => onSelectBriefTrack('Me and Mr. Mouse — Animation Music Package')}
                  className="rounded-lg border border-[#D8D1C5] px-3.5 py-1.5 text-[#171411] hover:border-[#171411] transition-colors"
                >
                  Ask about this project →
                </button>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Card 2: For Songwriters */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -3 }}
          className="max-w-xl rounded-2xl bg-white p-6 sm:p-8 shadow-md border border-white/80 space-y-3 transition-shadow hover:shadow-lg"
        >
          <h3 className="font-serif text-2xl font-bold text-[#171411]">For Songwriters</h3>
          <p className="text-sm text-[#3A3631] leading-relaxed">
            Writing songs with a screen in mind? We&apos;re interested in writers whose work could
            live in film, television, and campaigns — especially songs with a strong sense of
            place.
          </p>
          <p className="text-sm text-[#3A3631] leading-relaxed">
            Introduce yourself and your catalog through the brief builder below, and tell us where
            you hear your songs playing.
          </p>
        </motion.article>

        {/* How Licensing Works — 4 Step Cards */}
        <div className="pt-4 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
              HOW LICENSING WORKS
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
              From brief to cleared track
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LICENSING_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white p-6 shadow-sm border border-white/80 space-y-2.5 transition-shadow hover:shadow-lg"
              >
                <span className="font-serif text-3xl font-bold text-[#C8841E] block">
                  {step.num}
                </span>
                <h3 className="font-heading text-base font-bold text-[#171411]">{step.title}</h3>
                <p className="text-xs sm:text-sm text-[#4A453F] leading-relaxed">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
