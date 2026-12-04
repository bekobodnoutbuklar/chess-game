import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outDir = join(process.cwd(), "public", "sounds");
await mkdir(outDir, { recursive: true });

function wav({ frequency, duration, volume = 0.25, type = "sine" }) {
  const sampleRate = 44100;
  const samples = Math.floor(sampleRate * duration);
  const buffer = Buffer.alloc(44 + samples * 2);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + samples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(samples * 2, 40);

  for (let i = 0; i < samples; i += 1) {
    const t = i / sampleRate;
    const envelope = Math.min(1, i / 220) * Math.max(0, 1 - i / samples);
    let wave = Math.sin(2 * Math.PI * frequency * t);
    if (type === "square") wave = Math.sign(wave);
    const value = Math.max(-1, Math.min(1, wave * envelope * volume));
    buffer.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  return buffer;
}

await writeFile(join(outDir, "move.wav"), wav({ frequency: 420, duration: 0.09, volume: 0.18 }));
await writeFile(join(outDir, "capture.wav"), wav({ frequency: 180, duration: 0.13, volume: 0.24, type: "square" }));
await writeFile(join(outDir, "check.wav"), wav({ frequency: 660, duration: 0.18, volume: 0.2 }));
await writeFile(join(outDir, "end.wav"), wav({ frequency: 300, duration: 0.35, volume: 0.2 }));

console.log("Generated sound effects.");