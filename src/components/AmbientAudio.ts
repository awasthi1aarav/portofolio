export type MoodTrackId = 'calm' | 'focus' | 'nocturne' | 'dreamy' | 'space';

export interface MoodTrack {
  id: MoodTrackId;
  mood: string;
  title: string;
  composer: string;
  tempoMs: number;
  filterHz: number;
  style: 'piano' | 'pad';
  score: [number[], number][];
}

export const MOOD_PLAYLIST: MoodTrack[] = [
  {
    id: 'calm',
    mood: 'Calm',
    title: 'Gymnopédie No. 1',
    composer: 'Erik Satie (1888)',
    tempoMs: 780,
    filterHz: 1650,
    style: 'piano',
    score: [
      [[43], 0.55], [[54, 59, 62], 0.36], [[], 0],
      [[38], 0.55], [[57, 61, 66], 0.36], [[], 0],
      [[43], 0.55], [[54, 59, 62, 78], 0.48], [[81], 0.5],
      [[38, 79], 0.5], [[57, 61, 66, 78], 0.44], [[73], 0.45],
      [[43, 71], 0.48], [[54, 59, 62, 73], 0.44], [[74], 0.48],
      [[38, 69], 0.5], [[57, 61, 66], 0.34], [[], 0],
      [[47], 0.52], [[54, 59, 62, 78], 0.46], [[81], 0.5],
      [[40, 79], 0.5], [[55, 59, 64, 78], 0.44], [[73], 0.44],
      [[45, 71], 0.48], [[55, 61, 64, 73], 0.44], [[74], 0.48],
      [[38, 74], 0.5], [[57, 61, 66], 0.34], [[], 0],
    ],
  },
  {
    id: 'focus',
    mood: 'Focus',
    title: 'Prelude in C Major (BWV 846)',
    composer: 'J. S. Bach (1722)',
    tempoMs: 260,
    filterHz: 2100,
    style: 'piano',
    score: [
      // C major arpeggio
      [[48], 0.5], [[52], 0.38], [[55], 0.4], [[60], 0.42], [[64], 0.44], [[55], 0.36], [[60], 0.38], [[64], 0.4],
      // Dm7/C
      [[48], 0.5], [[50], 0.38], [[57], 0.4], [[62], 0.42], [[65], 0.44], [[57], 0.36], [[62], 0.38], [[65], 0.4],
      // G7/B
      [[47], 0.5], [[50], 0.38], [[55], 0.4], [[62], 0.42], [[65], 0.44], [[55], 0.36], [[62], 0.38], [[65], 0.4],
      // C major resolve
      [[48], 0.5], [[52], 0.38], [[55], 0.4], [[60], 0.42], [[64], 0.44], [[55], 0.36], [[60], 0.38], [[64], 0.4],
      // Am7/C
      [[48], 0.5], [[52], 0.38], [[57], 0.4], [[64], 0.42], [[69], 0.44], [[57], 0.36], [[64], 0.38], [[69], 0.4],
      // D7/C
      [[48], 0.5], [[50], 0.38], [[54], 0.4], [[57], 0.42], [[62], 0.44], [[54], 0.36], [[57], 0.38], [[62], 0.4],
    ],
  },
  {
    id: 'nocturne',
    mood: 'Nocturne',
    title: 'Moonlight Sonata (Op. 27)',
    composer: 'L. van Beethoven (1801)',
    tempoMs: 410,
    filterHz: 1350,
    style: 'piano',
    score: [
      // C#m slow triplets
      [[37, 56], 0.5], [[61], 0.35], [[64], 0.36], [[56], 0.34], [[61], 0.35], [[64], 0.36],
      [[37, 56], 0.46], [[61], 0.34], [[64], 0.36], [[56], 0.34], [[61], 0.35], [[64], 0.36],
      // C#m/B
      [[35, 56], 0.5], [[61], 0.35], [[64], 0.36], [[56], 0.34], [[61], 0.35], [[64], 0.36],
      // A major -> D major (Neapolitan)
      [[33, 57], 0.5], [[61], 0.35], [[64], 0.36], [[30, 57], 0.48], [[62], 0.36], [[66], 0.38],
      // G#7 -> C#m
      [[32, 56], 0.5], [[60], 0.35], [[63], 0.36], [[56, 68], 0.44], [[61], 0.35], [[64], 0.36],
    ],
  },
  {
    id: 'dreamy',
    mood: 'Dreamy',
    title: 'Clair de Lune Motif',
    composer: 'Claude Debussy (1905)',
    tempoMs: 560,
    filterHz: 1550,
    style: 'piano',
    score: [
      [[53, 65], 0.45], [[61, 68], 0.42], [[56, 65], 0.4],
      [[53, 61], 0.42], [[58, 65], 0.4], [[56, 63], 0.38],
      [[51, 61], 0.42], [[56, 63], 0.4], [[53, 61], 0.38],
      [[49, 58], 0.42], [[53, 61], 0.4], [[51, 58], 0.36],
      [[46, 56], 0.44], [[53, 61, 65], 0.4], [[], 0],
      [[49, 61, 68], 0.45], [[56, 65], 0.38], [[], 0],
    ],
  },
  {
    id: 'space',
    mood: 'Deep Space',
    title: 'Orbital Ambient Pad',
    composer: 'Generative Synth',
    tempoMs: 4200,
    filterHz: 920,
    style: 'pad',
    score: [
      [[48, 55, 59, 62, 64], 0.42],
      [[45, 52, 55, 59, 60], 0.4],
      [[41, 48, 52, 55, 57], 0.42],
      [[43, 50, 55, 59, 62], 0.4],
    ],
  },
];

class MoodPlaylistEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private running = false;
  private currentTrack: MoodTrack = MOOD_PLAYLIST[0];

  private midiToHz(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private triggerNote(midi: number, velocity: number, delaySec = 0) {
    if (!this.ctx || !this.filter) return;
    const now = this.ctx.currentTime + delaySec;
    const freq = this.midiToHz(midi);

    if (this.currentTrack.style === 'pad') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = midi < 50 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((midi % 2 === 0 ? 1 : -1) * 4.5, now);

      const peak = velocity * (midi < 50 ? 0.24 : 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 1.3);
      gain.gain.exponentialRampToValueAtTime(0.0006, now + 4.8);
      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now);
      osc.stop(now + 5.0);
      return;
    }

    const harmonics: [OscillatorType, number, number][] = [
      ['sine', 1, 1.0],
      ['triangle', 2, 0.24],
      ['sine', 3, 0.08],
    ];
    const voiceGain = this.ctx.createGain();
    const peak = velocity * (midi < 52 ? 0.22 : 0.14);
    const decay = midi < 52 ? 3.2 : 2.2;

    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(peak, now + 0.022);
    voiceGain.gain.exponentialRampToValueAtTime(peak * 0.42, now + 0.32);
    voiceGain.gain.exponentialRampToValueAtTime(0.0005, now + decay);
    voiceGain.connect(this.filter);

    harmonics.forEach(([type, mult, level]) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const hGain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq * mult, now);
      hGain.gain.setValueAtTime(level, now);
      osc.connect(hGain);
      hGain.connect(voiceGain);
      osc.start(now);
      osc.stop(now + decay + 0.1);
    });
  }

  private playBeat() {
    if (!this.running) return;
    const [notes, vel] = this.currentTrack.score[this.step % this.currentTrack.score.length];
    this.step += 1;
    notes.forEach((n, idx) => {
      this.triggerNote(n, vel, idx * (this.currentTrack.style === 'pad' ? 0.07 : 0.018));
    });
  }

  public setTrack(trackId: MoodTrackId, autoPlay = true): boolean {
    const found = MOOD_PLAYLIST.find((t) => t.id === trackId) ?? MOOD_PLAYLIST[0];
    this.currentTrack = found;
    this.step = 0;
    if (this.filter && this.ctx) {
      this.filter.frequency.setTargetAtTime(found.filterHz, this.ctx.currentTime, 0.15);
    }
    if (this.running || autoPlay) {
      return this.start();
    }
    return false;
  }

  public start(): boolean {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.setValueAtTime(this.currentTrack.filterHz, this.ctx.currentTime);
        this.filter.Q.setValueAtTime(0.7, this.ctx.currentTime);

        this.filter.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      this.running = true;
      const now = this.ctx.currentTime;
      this.masterGain!.gain.cancelScheduledValues(now);
      this.masterGain!.gain.setValueAtTime(Math.max(0.0001, this.masterGain!.gain.value), now);
      this.masterGain!.gain.linearRampToValueAtTime(0.52, now + 0.6);

      if (this.timerId !== null) window.clearInterval(this.timerId);
      this.playBeat();
      this.timerId = window.setInterval(() => this.playBeat(), this.currentTrack.tempoMs);
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.running = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    }
  }
}

export const ambientAudio = new MoodPlaylistEngine();
