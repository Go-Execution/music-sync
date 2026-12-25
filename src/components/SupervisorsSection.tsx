import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import { SUPERVISOR_POINTS } from '@/data/catalogData';

type SupervisorsSectionProps = {
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
};

export default function SupervisorsSection({
  isPlayingMusic,
  onToggleMusic,
}: SupervisorsSectionProps) {
  return (
    <section id="supervisors" className="relative z-10 bg-espresso py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Pitch Points */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4A83A] block mb-2">
                FOR MUSIC SUPERVISORS &amp; FILMMAKERS
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                Built to make your clearance easy
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              We know the deadline pressure on your side of the desk. Perfect Pitch pitches like
              we&apos;d want to be pitched to: the right songs, clearly presented, with a real
              person ready to talk terms.
            </p>

            <ul className="space-y-3.5 pt-2">
              {SUPERVISOR_POINTS.map((point, idx) => (
                <motion.li
                  key={point.lead}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#E4A83A] flex-shrink-0" />
                  <span>
                    <strong className="font-semibold text-white">{point.lead}</strong> —{' '}
                    {point.body}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Studio Producer Photo + Music Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
              <img
                src="/media/studio-producer.jpg"
                alt="Music producer at studio mixing console"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <button
                onClick={onToggleMusic}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-[#E4A83A] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#171411] shadow-xl transition-all hover:bg-[#f0b94f] hover:scale-[1.02] active:scale-95"
              >
                {isPlayingMusic ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current" />
                )}
                <span>
                  {isPlayingMusic
                    ? 'Pause — "Move To California"'
                    : 'Tap for music — "Move To California"'}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
