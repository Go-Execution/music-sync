import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Download } from 'lucide-react';
import { CONTACT_EMAIL } from '@/data/catalogData';
import AutoPlayVideo from './AutoPlayVideo';

const INQUIRY_REASONS = [
  'Licensing a track for a production',
  'Requesting a curated sync playlist',
  'Commercial / brand / city campaign',
  'Animation & Me and Mr. Mouse inquiry',
  'Songwriter / publishing submission',
  'Press / artist booking / EPK request',
];

const TRACK_PACKAGES = [
  'Not sure yet — recommend selections',
  '"L.A." — Signature Anthem',
  'Move To California — Jeremiah a.k.a. Joby',
  'Braedn Lance — "Big Texas" / Sync Licensing',
  'Manuel Love — RODIO EP / Latin Urban Sync',
  'Me and Mr. Mouse — Animation Music Package',
  'Catalog Samplers for Film & TV',
  'Custom Sync Brief — Production Licensing',
];

type ContactProps = {
  preselectedTrackName: string;
};

export default function Contact({ preselectedTrackName }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [reason, setReason] = useState(INQUIRY_REASONS[0]);
  const [trackOrPackage, setTrackOrPackage] = useState(TRACK_PACKAGES[0]);
  const [projectName, setProjectName] = useState('');
  const [sceneDetails, setSceneDetails] = useState('');
  const [senderInfo, setSenderInfo] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedTrackName) return;
    setTrackOrPackage(preselectedTrackName);
    window.setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [preselectedTrackName]);

  const briefText = useMemo(() => {
    const lines = [
      'Hello Perfect Pitch Music Publishing Co.,',
      '',
      `I'm reaching out about: ${reason}.`,
      `Track / package of interest: ${trackOrPackage}.`,
    ];
    if (projectName.trim()) {
      lines.push(`Production / project: ${projectName.trim()}`);
    }
    if (sceneDetails.trim()) {
      lines.push(`Scene / usage details: ${sceneDetails.trim()}`);
    }
    lines.push('');
    lines.push('Could you please send listening links and licensing details?');
    if (senderInfo.trim()) {
      lines.push('');
      lines.push(`Best,\n${senderInfo.trim()}`);
    }
    return lines.join('\n');
  }, [reason, trackOrPackage, projectName, sceneDetails, senderInfo]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Sync Brief — ${projectName.trim() || trackOrPackage}`
    );
    const body = encodeURIComponent(briefText);
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [projectName, trackOrPackage, briefText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'perfect-pitch-licensing-brief.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const packageOptions = TRACK_PACKAGES.includes(trackOrPackage)
    ? TRACK_PACKAGES
    : [trackOrPackage, ...TRACK_PACKAGES];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-10 bg-ice-section py-16 sm:py-24 text-[#1A1714] border-t border-[#C9E3F8]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A4B7C] block mb-2">
            START A CONVERSATION
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#171411] leading-tight">
            Build your licensing brief
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A453F] leading-relaxed">
            Answer a few questions and we&apos;ll draft your inquiry for you — then email it to us,
            copy it, or download it. Reach Perfect Pitch at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#1A4B7C] underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </motion.div>

        {/* Centered Animated Neon Logo Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="my-8 flex justify-center"
        >
          <div className="w-52 sm:w-64 aspect-[4/3] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-black/15">
            <AutoPlayVideo
              src="/media/logo-neon.mp4"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Two-Column Interactive Brief Builder */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Brief Form Inputs */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label
                htmlFor="brief-reason"
                className="block text-xs font-bold text-[#171411] mb-1.5"
              >
                I&apos;m reaching out about
              </label>
              <select
                id="brief-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full rounded-xl border border-[#C6DDF0] bg-white px-4 py-3 text-sm text-[#171411] shadow-sm focus:border-[#1A4B7C] focus:outline-none"
              >
                {INQUIRY_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="brief-track"
                className="block text-xs font-bold text-[#171411] mb-1.5"
              >
                Track or package of interest
              </label>
              <select
                id="brief-track"
                value={trackOrPackage}
                onChange={(e) => setTrackOrPackage(e.target.value)}
                className="w-full rounded-xl border border-[#C6DDF0] bg-white px-4 py-3 text-sm text-[#171411] shadow-sm focus:border-[#1A4B7C] focus:outline-none"
              >
                {packageOptions.map((pkg) => (
                  <option key={pkg} value={pkg}>
                    {pkg}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="brief-project"
                className="block text-xs font-bold text-[#171411] mb-1.5"
              >
                Production / project name
              </label>
              <input
                id="brief-project"
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Untitled indie feature, tourism campaign..."
                className="w-full rounded-xl border border-[#C6DDF0] bg-white px-4 py-3 text-sm text-[#171411] placeholder:text-[#8E877E] shadow-sm focus:border-[#1A4B7C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-scene"
                className="block text-xs font-bold text-[#171411] mb-1.5"
              >
                The scene or use
              </label>
              <textarea
                id="brief-scene"
                rows={4}
                value={sceneDetails}
                onChange={(e) => setSceneDetails(e.target.value)}
                placeholder="Describe the scene, mood, or campaign — the more picture you paint, the better the pitch back."
                className="w-full resize-none rounded-xl border border-[#C6DDF0] bg-white px-4 py-3 text-sm text-[#171411] placeholder:text-[#8E877E] shadow-sm focus:border-[#1A4B7C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-sender"
                className="block text-xs font-bold text-[#171411] mb-1.5"
              >
                Your name &amp; company
              </label>
              <input
                id="brief-sender"
                type="text"
                value={senderInfo}
                onChange={(e) => setSenderInfo(e.target.value)}
                placeholder="Name, company or production"
                className="w-full rounded-xl border border-[#C6DDF0] bg-white px-4 py-3 text-sm text-[#171411] placeholder:text-[#8E877E] shadow-sm focus:border-[#1A4B7C] focus:outline-none"
              />
            </div>
          </div>

          {/* Right Column: Live Brief Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white p-6 sm:p-7 shadow-md border border-[#D4E6F5] space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#171411]">Your brief</h3>
                <p className="text-xs text-[#6B635B] mt-0.5">
                  Send it to{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-[#C83E2B] underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl bg-[#F4F8FC] border border-[#DCEAF6] p-4 font-body text-xs sm:text-sm text-[#23201C] leading-relaxed min-h-[190px]">
                {briefText}
              </pre>

              {/* 3 Action Buttons: Email / Copy / Download .txt */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E4A83A] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#171411] shadow-sm transition-all hover:bg-[#f0b94f]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email this brief</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#171411] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all hover:bg-[#2C2722]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Brief'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C6DDF0] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#171411] transition-all hover:border-[#171411]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download .txt</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
