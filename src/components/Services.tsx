import { motion } from 'framer-motion';
import { WHAT_WE_DO } from '@/data/catalogData';

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-10 bg-ice-section py-16 sm:py-24 text-[#1A1714] border-t border-[#C9E3F8]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
            WHAT WE DO
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
            Publishing, pitching &amp; licensing — under one roof
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A453F] leading-relaxed">
            Four ways we put songs to work, for the productions that need them and the writers who
            create them.
          </p>
        </motion.div>

        <div className="divide-y divide-[#C4DFEF] border-t border-b border-[#C4DFEF]">
          {WHAT_WE_DO.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="grid gap-3 py-7 sm:py-8 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-1 font-mono text-sm font-semibold text-[#C8841E]">
                {item.num}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#171411]">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm sm:text-base text-[#3A3631] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
