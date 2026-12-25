import { useCallback, useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import MusicCatalog from '@/components/MusicCatalog';
import ArtistEPKs from '@/components/ArtistEPKs';
import SupervisorsSection from '@/components/SupervisorsSection';
import ProjectsAndProcess from '@/components/ProjectsAndProcess';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingMusicNotes from '@/components/FloatingMusicNotes';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [preselectedTrackName, setPreselectedTrackName] = useState('');

  useEffect(() => {
    const audio = new Audio('/media/move-to-california.mp3');
    audio.loop = true;
    audio.preload = 'metadata';

    const onPlay = () => setIsPlayingMusic(true);
    const onPause = () => setIsPlayingMusic(false);
    const onEnded = () => setIsPlayingMusic(false);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, []);

  const handleSelectBriefTrack = useCallback((trackName: string) => {
    setPreselectedTrackName(trackName);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#87CBF8] text-[#1A1714] overflow-x-hidden">
      <FloatingMusicNotes />
      <Header isPlayingMusic={isPlayingMusic} onToggleMusic={handleToggleMusic} />
      <main>
        <Hero
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
          onSelectBriefTrack={handleSelectBriefTrack}
        />
        <About />
        <Services />
        <MusicCatalog
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
          onRequestTrack={handleSelectBriefTrack}
        />
        <ArtistEPKs onRequestArtist={handleSelectBriefTrack} />
        <SupervisorsSection
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
        />
        <ProjectsAndProcess onSelectBriefTrack={handleSelectBriefTrack} />
        <Contact preselectedTrackName={preselectedTrackName} />
      </main>
      <Footer />
    </div>
  );
}
