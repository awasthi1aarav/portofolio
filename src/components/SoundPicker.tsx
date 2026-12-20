import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MOOD_PLAYLIST, MoodTrackId } from './AmbientAudio';

interface SoundPickerProps {
  playing: boolean;
  trackId: MoodTrackId;
  labelOn: string;
  labelOff: string;
  onTogglePlay: () => void;
  onSelectTrack: (id: MoodTrackId) => void;
}

export const SoundPicker: React.FC<SoundPickerProps> = ({
  playing,
  trackId,
  labelOn,
  labelOff,
  onTogglePlay,
  onSelectTrack,
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const current = MOOD_PLAYLIST.find((t) => t.id === trackId) ?? MOOD_PLAYLIST[0];

  return (
    <div ref={wrapRef} className="lang-picker-root">
      <button
        type="button"
        className={playing || open ? 'util-pill is-playing' : 'util-pill'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        title="5-Mood Classical & Ambient Playlist"
      >
        {playing ? <Volume2 size={13} /> : <VolumeX size={13} />}
        <span>{playing ? current.mood : labelOff}</span>
      </button>

      {open && (
        <div className="lang-popover" role="dialog" aria-label="Mood music playlist">
          <div className="sound-popover-head">
            <span className="mono-dim" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Music size={12} /> 5-MOOD PLAYLIST
            </span>
            <button type="button" className="sound-play-btn" onClick={onTogglePlay}>
              {playing ? <Pause size={12} /> : <Play size={12} />}
              <span>{playing ? labelOn : 'Play'}</span>
            </button>
          </div>

          <ul className="lang-list" role="listbox">
            {MOOD_PLAYLIST.map((track) => {
              const active = track.id === trackId;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={active ? 'lang-option is-active' : 'lang-option'}
                    onClick={() => onSelectTrack(track.id)}
                  >
                    <span className="lang-option-names">
                      <strong>{track.title}</strong>
                      <small>{track.composer}</small>
                    </span>
                    <span className="lang-option-right">{track.mood}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
