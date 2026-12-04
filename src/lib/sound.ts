let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!context) context = new AudioCtor();
  return context;
}

export type SoundName = "move" | "capture" | "check" | "end";

export function playSound(name: SoundName): void {
  const audio = getContext();
  if (!audio) return;
  if (audio.state === "suspended") void audio.resume();

  const source = audio.createBufferSource();
  const gain = audio.createGain();
  const frequencies: Record<SoundName, number> = {
    move: 420,
    capture: 180,
    check: 660,
    end: 300,
  };
  const duration = name === "end" ? 0.35 : name === "check" ? 0.18 : 0.1;
  const sampleRate = audio.sampleRate;
  const buffer = audio.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < data.length; i += 1) {
    const t = i / sampleRate;
    const envelope = Math.min(1, i / 220) * Math.max(0, 1 - i / data.length);
    data[i] = Math.sin(2 * Math.PI * frequencies[name] * t) * envelope * 0.18;
  }

  source.buffer = buffer;
  gain.gain.value = 0.6;
  source.connect(gain);
  gain.connect(audio.destination);
  source.start();
}