import { ExternalLink, Play } from 'lucide-react';
import { CONTACT_EMAIL, DISCO_LINKS } from '@/data/catalogData';

type ArtistEPKsProps = {
  onRequestArtist: (artistPackage: string) => void;
};

export default function ArtistEPKs({ onRequestArtist }: ArtistEPKsProps) {
  return (
    <section id="artists" className="bg-sky-section pb-16 sm:pb-24 text-[#1A1714]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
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
        </div>

        {/* Side-by-side Artist EPK White Cards */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          {/* Card 1: Braedn Lance */}
          <article className="rounded-2xl bg-white p-6 sm:p-8 shadow-md border border-white/80 space-y-5">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#171411]">
                Braedn Lance
              </h3>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B635B] mt-1">
                SINGER | SONGWRITER | ENTREPRENEUR
              </p>
            </div>

            {/* Socials */}
            <div className="space-y-2 border-y border-[#ECE7DF] py-3.5 text-xs sm:text-sm">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                SOCIALS
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#171411]">
                  TikTok <span className="font-normal text-[#4A453F]">@braednlance</span> — 161k
                  Followers
                </span>
                <span className="font-semibold text-[#C83E2B]">2.5MM Likes</span>
              </div>
              <div className="text-[#4A453F]">
                <span className="font-semibold text-[#171411]">Instagram</span> — 16.4k Followers
              </div>
            </div>

            {/* Video / Visual Preview */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                VIDEO
              </span>
              <a
                href={DISCO_LINKS.bigTexas}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-[#171411]"
              >
                <img
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80"
                  alt="Braedn Lance — Big Texas"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4A83A] text-[#171411] shadow-lg transition-transform group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current translate-x-0.5" />
                  </div>
                </div>
              </a>
              <p className="text-xs text-[#6B635B]">&ldquo;Big Texas&rdquo; — official music video</p>
            </div>

            {/* Bio */}
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                BIO
              </span>
              <p className="text-sm text-[#3A3631] leading-relaxed">
                Braedn Lance is a passionate and energetic singer blending country and R&amp;B
                influences. Known for his strong character and love for connecting through music, he
                debuted in 2022 with &ldquo;4 REAL&rdquo; alongside TY MARCH. In 2025, he released
                &ldquo;Big Texas,&rdquo; a bold anthem that reflects his talent and dynamic style.
                Backed by Perfect Pitch, Braedn engages a growing audience of 161k on TikTok and
                16.4k on Instagram, inspiring listeners with his versatile sound and dedication to
                his craft.
              </p>
            </div>

            {/* Releases & Links */}
            <div className="space-y-3 pt-2 border-t border-[#ECE7DF]">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                RELEASES
              </span>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#C83E2B]">
                <a
                  href={DISCO_LINKS.bigTexas}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>&#9654; &ldquo;Big Texas&rdquo;</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={DISCO_LINKS.musicSelection}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <span>&#9654; &ldquo;4 REAL&rdquo;</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <a
                  href={DISCO_LINKS.musicSelection}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#C83E2B] hover:underline"
                >
                  &#9654; DISCO — Perfect Pitch Catalog
                </a>
                <button
                  onClick={() => onRequestArtist('Braedn Lance — "Big Texas" / Sync Licensing')}
                  className="font-semibold text-[#171411] hover:text-[#C8841E]"
                >
                  License Braedn Lance →
                </button>
              </div>

              <p className="text-xs text-[#6B635B] pt-1">
                <strong className="text-[#171411]">Contact:</strong>{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </article>

          {/* Card 2: Manuel Love */}
          <article className="rounded-2xl bg-white p-6 sm:p-8 shadow-md border border-white/80 space-y-5">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#171411]">
                Manuel Love
              </h3>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B635B] mt-1">
                SYNC LICENSING ONE-SHEET
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                {['LATIN URBAN', 'CARIBBEAN TRAP', 'MELODIC STREET'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#F3EFE8] px-2.5 py-0.5 text-[#5A5147]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="space-y-2 border-y border-[#ECE7DF] py-3.5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#171411]">
                  TikTok <span className="font-normal text-[#4A453F]">@manuel.love2</span> —
                  90,000+ Followers
                </span>
                <span className="font-semibold text-[#C83E2B]">800,000+ Likes</span>
              </div>
              <div className="text-[#4A453F]">
                <span className="font-semibold text-[#171411]">Instagram</span> @manuel2love
              </div>
            </div>

            {/* Artist Info */}
            <div className="space-y-1.5 text-xs sm:text-sm text-[#3A3631]">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                ARTIST INFO
              </span>
              <p>
                <strong className="text-[#171411]">Songs / Videos:</strong> Romo &amp; Musica
                &bull; Sin Amor &bull; Mi Dia
              </p>
              <p>
                <strong className="text-[#171411]">Genre:</strong> Latin Urban / Caribbean Trap /
                Melodic Street
              </p>
              <p>
                <strong className="text-[#171411]">Mood:</strong> Street romantic &bull; Emotional
                &bull; Caribbean grit &bull; Viral energy
              </p>
              <p>
                <strong className="text-[#171411]">RIYL:</strong> Bad Bunny &bull; Jhay Cortez
                &bull; Myke Towers &bull; El Alfa &bull; Sech
              </p>
            </div>

            {/* Video Visual */}
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                VIDEO
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={DISCO_LINKS.manuelLove}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group space-y-1.5"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-[#171411]">
                    <img
                      src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"
                      alt="Manuel Love — Mi Dia"
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E4A83A] text-[#171411]">
                        <Play className="h-4 w-4 fill-current translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6B635B]">
                    &ldquo;Mi Dia&rdquo; — from his debut EP RODIO
                  </p>
                </a>

                <a
                  href={DISCO_LINKS.manuelLove}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group space-y-1.5"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-[#171411]">
                    <img
                      src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"
                      alt="Manuel Love — Sin Amor"
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E4A83A] text-[#171411]">
                        <Play className="h-4 w-4 fill-current translate-x-0.5" />
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6B635B]">&ldquo;Sin Amor&rdquo; — Manuel Love</p>
                </a>
              </div>
            </div>

            {/* About the Artist */}
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                ABOUT THE ARTIST
              </span>
              <p className="text-sm text-[#3A3631] leading-relaxed">
                From Puerto Plata to the world. Manuel Love is an emerging urban Latin artist from
                Puerto Plata, Dominican Republic. In March 2025 he released his debut EP{' '}
                <strong className="text-[#171411]">RODIO</strong>, produced by Dekumpozed, a
                respected Texas-based producer, and backed by the U.S. creative publishing house
                Perfect Pitch. His musical approach fuses Latin rhythms with honest, vibrant
                storytelling that reflects his Caribbean roots. With more than 90,000 followers and
                over 800,000 likes on TikTok, his digital presence continues to grow steadily and
                organically.
              </p>
            </div>

            {/* Highlights */}
            <div className="rounded-xl bg-[#FAF8F4] border border-[#ECE7DF] p-4 space-y-1.5 text-xs text-[#3A3631]">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block mb-1">
                HIGHLIGHTS
              </span>
              <p>
                &bull; <strong className="text-[#171411]">Ownership:</strong> 100 Percent Master and
                Publishing Controlled
              </p>
              <p>
                &bull; <strong className="text-[#171411]">Assets Available:</strong> Full Mix &bull;
                Instrumental &bull; Clean Version &bull; Stems
              </p>
              <p>
                &bull; <strong className="text-[#171411]">Quality:</strong> Broadcast Ready (Pro
                Mixed and Mastered)
              </p>
              <p>
                &bull; <strong className="text-[#171411]">Use Cases:</strong> Film &bull; TV &bull;
                Sports &bull; Lifestyle &bull; Latin Content &bull; Trailers
              </p>
            </div>

            {/* Marketing Strategy */}
            <div className="space-y-1.5 text-xs sm:text-sm text-[#3A3631]">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8075] block">
                MARKETING STRATEGY
              </span>
              <p className="leading-relaxed">
                Sync focus: lifestyle content, Spanish urban TV, romantic soap operas, films, and
                youth culture. Authentic visuals and sound support strong sync use. Perfect Pitch
                curates a one-stop sync catalog with over 250 cleared sync-ready songs.
              </p>
            </div>

            {/* Listen & Contact */}
            <div className="space-y-2 pt-2 border-t border-[#ECE7DF]">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap items-center gap-4 font-bold text-[#C83E2B]">
                  <a
                    href={DISCO_LINKS.manuelLove}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>&#9654; Listen — RODIO EP</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={DISCO_LINKS.manuelLove}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>&#9654; Listen — Reggaeton / Latin</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <button
                  onClick={() => onRequestArtist('Manuel Love — RODIO EP / Latin Urban Sync')}
                  className="font-semibold text-[#171411] hover:text-[#C8841E]"
                >
                  License Manuel Love →
                </button>
              </div>
              <p className="text-xs text-[#6B635B]">
                <strong className="text-[#171411]">Contact:</strong>{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
