import { useEffect, useRef } from 'react';
import { Phone, Mail } from 'lucide-react';

export default function About() {
  const logoVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = logoVideoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  return (
    <section id="about" className="bg-sky-section py-16 sm:py-24 text-[#1A1714]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Story + 2x2 Pillar Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
                ABOUT THE COMPANY
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
                A publisher with a pitcher&apos;s ear
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#23201C] leading-relaxed">
              <p>
                Perfect Pitch — Perfect Pitch Foreva Publishing — specializes in creating and
                licensing original music for film, television, advertising, sports, and destination
                marketing. <strong className="font-semibold text-[#171411]">We own the masters to all of our recordings</strong>,
                which allows for flexible and efficient licensing for commercial, promotional, and
                multimedia uses.
              </p>

              <p>
                The catalog has a hometown. Our signature anthem &ldquo;L.A.&rdquo; — an upbeat,
                high-energy blend of Jazz, Hip-Hop, and cinematic orchestration — captures the
                spirit, culture, diversity, and global influence of Los Angeles and California.
                Around it sits a diverse, multi-genre catalog —{' '}
                <strong className="font-semibold text-[#171411]">
                  Hip-Hop, Country/Americana, Jazz, Film/TV Scores, and Latin/Spanish-language music
                </strong>{' '}
                — all available for sync.
              </p>

              <p>
                Whether you are clearing one perfect track for a pivotal scene or looking for a
                publishing partner for your own songs, the conversation starts the same way: with
                the music.
              </p>
            </div>

            {/* 2x2 Value Pillar Cards */}
            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-xl bg-white/95 p-5 shadow-sm border border-white/80">
                <h3 className="font-heading text-sm font-bold text-[#171411]">
                  We own the masters
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A453F] leading-relaxed">
                  One-stop, flexible licensing — commercial, promotional, and multimedia uses, with
                  stems and mixes available.
                </p>
              </div>

              <div className="rounded-xl bg-white/95 p-5 shadow-sm border border-white/80">
                <h3 className="font-heading text-sm font-bold text-[#171411]">
                  Relationship-driven
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A453F] leading-relaxed">
                  Ongoing, personal outreach to independent film and licensing projects — not mass
                  blasts.
                </p>
              </div>

              <div className="rounded-xl bg-white/95 p-5 shadow-sm border border-white/80">
                <h3 className="font-heading text-sm font-bold text-[#171411]">
                  Los Angeles at heart
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A453F] leading-relaxed">
                  A signature collection of LA-themed music for city stories, tourism, and brand
                  campaigns.
                </p>
              </div>

              <div className="rounded-xl bg-white/95 p-5 shadow-sm border border-white/80">
                <h3 className="font-heading text-sm font-bold text-[#171411]">
                  Family &amp; animation
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4A453F] leading-relaxed">
                  Music packages developed for animated co-productions in English and French.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Large Brand Logo Showcase + Founder / Partner Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* White Card with Animated Logo */}
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-md border border-white flex items-center justify-center">
              <div className="w-full max-w-[300px] aspect-[960/794] overflow-hidden rounded-xl bg-white">
                <video
                  ref={logoVideoRef}
                  src="/logo.mp4?slot=about"
                  poster="/logo-poster.png"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Founder & Partner Cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-white/95 p-4 shadow-sm border border-white/80 space-y-2">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#171411]">Ray Tyus</h3>
                  <p className="text-xs text-[#4A453F] leading-snug mt-1">
                    Founder / President — Perfect Pitch Foreva Publishing &bull; Artist Development
                    | Music Licensing
                  </p>
                </div>
                <div className="pt-2 border-t border-[#E5E2DC] space-y-1 text-[11px] font-mono text-[#1A4B7C]">
                  <a href="tel:7028065405" className="flex items-center gap-1.5 hover:underline">
                    <Phone className="h-3 w-3" />
                    <span>+1 (702) 806-5405</span>
                  </a>
                  <a
                    href="mailto:raytyus63@gmail.com"
                    className="flex items-center gap-1.5 hover:underline truncate"
                  >
                    <Mail className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">raytyus63@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-white/95 p-4 shadow-sm border border-white/80 space-y-2">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#171411]">Brence Skinner</h3>
                  <p className="text-xs text-[#4A453F] leading-snug mt-1">
                    Co-Founder — Perfect Pitch &bull; Creative Development | Strategic Partnerships
                  </p>
                </div>
                <div className="pt-2 border-t border-[#E5E2DC] space-y-1 text-[11px] font-mono text-[#1A4B7C]">
                  <a href="tel:4692790335" className="flex items-center gap-1.5 hover:underline">
                    <Phone className="h-3 w-3" />
                    <span>+1 (469) 279-0335</span>
                  </a>
                  <a
                    href="mailto:PerfectPitchForeva@gmail.com"
                    className="flex items-center gap-1.5 hover:underline truncate"
                  >
                    <Mail className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">PerfectPitchForeva@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Production & A&R Desk Pill */}
            <div className="rounded-xl bg-white/80 px-4 py-3 border border-white/80 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#171411]">
                Dekumpozed — Production &amp; A&amp;R
              </span>
              <a
                href="mailto:dekumpozedfrmnx@gmail.com"
                className="font-mono text-[11px] text-[#1A4B7C] hover:underline"
              >
                dekumpozedfrmnx@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
