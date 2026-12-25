import AutoPlayVideo from './AutoPlayVideo';

type BrandLogoProps = {
  variant?: 'header' | 'footer';
  showText?: boolean;
  className?: string;
};

/**
 * Clean square animated video brand lockup paired with luminous animated
 * "Perfect Pitch Foreva" editorial text — matching the reference screen recording.
 */
export default function BrandLogo({
  variant = 'header',
  showText = true,
  className = '',
}: BrandLogoProps) {
  const tileClasses =
    variant === 'header'
      ? 'h-12 w-12 sm:h-14 sm:w-14 rounded-xl p-1 shadow-[0_4px_18px_rgba(0,0,0,0.28)] ring-1 ring-white/25 group-hover:scale-[1.04]'
      : 'h-12 w-12 sm:h-14 sm:w-14 rounded-xl p-1 shadow-md ring-1 ring-white/20 group-hover:scale-[1.03]';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`relative block flex-shrink-0 overflow-hidden bg-white transition-transform duration-300 ${tileClasses}`}
      >
        <AutoPlayVideo
          src={`/logo.mp4?slot=${variant}`}
          poster="/logo-poster.png"
          className="h-full w-full object-contain"
        />
      </span>

      {showText ? (
        <span className="logo-text-sway leading-tight pr-2.5">
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight logo-text-luminous">
            {variant === 'header' ? 'Perfect Pitch Foreva' : 'Perfect Pitch'}
          </span>
          <span className="font-mono text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-white/75 mt-0.5">
            {variant === 'header'
              ? 'MUSIC LICENSING · SYNC'
              : 'FOREVA PUBLISHING · MUSIC LICENSING'}
          </span>
        </span>
      ) : (
        <span className="sr-only">Perfect Pitch Foreva Publishing LLC</span>
      )}
    </span>
  );
}
