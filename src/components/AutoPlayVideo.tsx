import { useCallback, useEffect, useRef } from 'react';

type AutoPlayVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  muted?: boolean;
};

/**
 * Reliable muted looping HTML5 video component that works around React 18's
 * omitted `muted` HTML attribute so autoplay starts consistently across browsers.
 */
export default function AutoPlayVideo({
  src,
  poster,
  className = '',
  muted = true,
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const tryPlay = useCallback(
    (video: HTMLVideoElement | null) => {
      if (!video) return;
      video.defaultMuted = muted;
      video.muted = muted;
      video.playsInline = true;
      if (muted) {
        video.setAttribute('muted', '');
      } else {
        video.removeAttribute('muted');
      }
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');

      if (video.paused) {
        video.play().catch(() => {});
      }
    },
    [muted]
  );

  const setRef = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      tryPlay(node);
    },
    [tryPlay]
  );

  useEffect(() => {
    const resumeIfPaused = () => {
      const video = videoRef.current;
      if (!video) return;
      tryPlay(video);
      if (!video.paused) {
        window.removeEventListener('pointerdown', resumeIfPaused);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        tryPlay(videoRef.current);
      }
    };

    window.addEventListener('pointerdown', resumeIfPaused, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pointerdown', resumeIfPaused);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [tryPlay]);

  return (
    <video
      ref={setRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted={muted}
      playsInline
      disablePictureInPicture
      preload="auto"
      aria-hidden="true"
      onLoadedData={(e) => tryPlay(e.currentTarget)}
      onCanPlay={(e) => tryPlay(e.currentTarget)}
      className={className}
    />
  );
}
