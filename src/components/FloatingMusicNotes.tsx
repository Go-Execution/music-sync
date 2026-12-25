import type { CSSProperties } from 'react';

type NoteSpec = {
  symbol: string;
  left: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
  rotStart: number;
  rotMid: number;
  rotEnd: number;
};

// Carefully spaced across left/right margins and background lanes so floating notes
// drift smoothly across the page just like the reference recording without crowding text.
const NOTES: NoteSpec[] = [
  { symbol: '♪', left: '2.5%', size: 22, color: '#DC2626', duration: 15, delay: -2, sway: 16, opacity: 0.72, rotStart: -14, rotMid: 10, rotEnd: -8 },
  { symbol: '♫', left: '7%', size: 26, color: '#2563EB', duration: 19, delay: -9, sway: -20, opacity: 0.68, rotStart: 8, rotMid: -12, rotEnd: 14 },
  { symbol: '♩', left: '12%', size: 20, color: '#E11D48', duration: 17, delay: -14, sway: 14, opacity: 0.6, rotStart: -10, rotMid: 14, rotEnd: -6 },
  { symbol: '♬', left: '22%', size: 22, color: '#1D4ED8', duration: 22, delay: -5, sway: -16, opacity: 0.28, rotStart: 12, rotMid: -8, rotEnd: 10 },
  { symbol: '♪', left: '33%', size: 19, color: '#D97706', duration: 18, delay: -11, sway: 18, opacity: 0.28, rotStart: -12, rotMid: 12, rotEnd: -10 },
  { symbol: '♫', left: '45%', size: 22, color: '#DC2626', duration: 21, delay: -16, sway: -14, opacity: 0.26, rotStart: 6, rotMid: -14, rotEnd: 12 },
  { symbol: '♪', left: '56%', size: 20, color: '#2563EB', duration: 16, delay: -4, sway: 16, opacity: 0.26, rotStart: -15, rotMid: 9, rotEnd: -12 },
  { symbol: '♬', left: '67%', size: 23, color: '#E11D48', duration: 20, delay: -13, sway: -18, opacity: 0.28, rotStart: 10, rotMid: -10, rotEnd: 15 },
  { symbol: '♩', left: '78%', size: 21, color: '#0D9488', duration: 17, delay: -7, sway: 16, opacity: 0.34, rotStart: -8, rotMid: 14, rotEnd: -10 },
  { symbol: '♫', left: '86%', size: 26, color: '#DC2626', duration: 18, delay: -1, sway: -20, opacity: 0.68, rotStart: 12, rotMid: -12, rotEnd: 8 },
  { symbol: '♪', left: '91%', size: 22, color: '#2563EB', duration: 14, delay: -10, sway: 14, opacity: 0.74, rotStart: -12, rotMid: 11, rotEnd: -9 },
  { symbol: '♬', left: '96%', size: 24, color: '#E11D48', duration: 19, delay: -6, sway: -16, opacity: 0.7, rotStart: 9, rotMid: -14, rotEnd: 12 },
  { symbol: '♪', left: '5%', size: 18, color: '#D97706', duration: 16, delay: -12, sway: 14, opacity: 0.64, rotStart: -10, rotMid: 12, rotEnd: -8 },
  { symbol: '♫', left: '93%', size: 20, color: '#1D4ED8', duration: 21, delay: -17, sway: -14, opacity: 0.66, rotStart: 14, rotMid: -9, rotEnd: 11 },
  { symbol: '𝄞', left: '10%', size: 24, color: '#4F46E5', duration: 23, delay: -3, sway: 18, opacity: 0.56, rotStart: -8, rotMid: 8, rotEnd: -6 },
  { symbol: '𝄞', left: '89%', size: 24, color: '#DC2626', duration: 22, delay: -15, sway: -18, opacity: 0.58, rotStart: 8, rotMid: -10, rotEnd: 10 },
];

export default function FloatingMusicNotes() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
    >
      {NOTES.map((note, index) => {
        const style = {
          left: note.left,
          fontSize: `${note.size}px`,
          color: note.color,
          animationDuration: `${note.duration}s`,
          animationDelay: `${note.delay}s`,
          '--sway-x': `${note.sway}px`,
          '--note-opacity': `${note.opacity}`,
          '--rot-start': `${note.rotStart}deg`,
          '--rot-mid': `${note.rotMid}deg`,
          '--rot-end': `${note.rotEnd}deg`,
          textShadow: '0 2px 8px rgba(255, 255, 255, 0.35)',
        } as CSSProperties;

        return (
          <span key={index} className="floating-music-note font-bold leading-none" style={style}>
            {note.symbol}
          </span>
        );
      })}
    </div>
  );
}
