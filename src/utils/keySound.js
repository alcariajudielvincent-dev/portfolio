/**
 * Boutique Custom Mechanical Keyboard Acoustic Engine (Web Audio API)
 * -------------------------------------------------------------------
 * Models the layered acoustics of a high-end gasket-mounted CNC aluminum
 * keyboard with PE-foam mod, POM stem switches, and thick 1.7mm PBT keycaps:
 *   1. Instant tactile leaf micro-tick (0ms)
 *   2. Crisp dry PBT transient snap (2.6kHz + 5.2kHz)
 *   3. Signature "marbly" PE-foam ceramic formant pop (820Hz -> 510Hz)
 *   4. Tight gasket-mounted aluminum case thock (190Hz -> 68Hz)
 *   5. Crisp dry top-housing rebound clack on key release
 */

let audioCtx = null;
let masterBus = null;
let noiseBuffer = null;

function getAudioEngine() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();

    // Tight studio mic bus: gentle highpass (removes sub-mud) + crisp compressor
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 58;

    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 8;
    comp.ratio.value = 4;
    comp.attack.value = 0.001;
    comp.release.value = 0.045;

    const outGain = audioCtx.createGain();
    outGain.gain.value = 1.15;

    hp.connect(comp);
    comp.connect(outGain);
    outGain.connect(audioCtx.destination);
    masterBus = hp;
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return { ctx: audioCtx, dest: masterBus };
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Crisp shaped white noise with slight emphasis on transient edges
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function triggerFilteredNoise(ctx, dest, buffer, time, duration, type, freq, q, gainPeak) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, time);
  if (q) filter.Q.setValueAtTime(q, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(gainPeak, time + 0.0006);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  src.start(time);
  src.stop(time + duration + 0.004);
}

function triggerTonePing(ctx, dest, time, duration, wave, startFreq, endFreq, gainPeak) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(startFreq, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), time + duration * 0.85);

  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(gainPeak, time + 0.0008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  osc.connect(gain);
  gain.connect(dest);

  osc.start(time);
  osc.stop(time + duration + 0.004);
}

/**
 * Play crisp boutique mechanical key-down sound (tactile leaf + marbly PBT bottom-out).
 */
export function playKeyDown(profile = 'tactile', { isWide = false, keyIndex = 0 } = {}) {
  if (profile === 'mute') return;
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, dest } = engine;
  const now = ctx.currentTime;
  const buffer = getNoiseBuffer(ctx);

  // Organic per-key acoustic variance (like slight position resonance across a plate)
  const positionTilt = 0.96 + ((keyIndex * 19) % 11) * 0.007;
  const microRand = 0.985 + Math.random() * 0.03;
  const pitch = positionTilt * microRand * (isWide ? 0.88 : 1.0);

  // Layer 1 (0ms): Ultra-crisp tactile switch-leaf pre-tick
  triggerFilteredNoise(ctx, dest, buffer, now, 0.0055, 'bandpass', 5600 * pitch, 3.6, 0.24);

  // Bottom-out hits 4.5ms after initial stem actuation for physical realism
  const bottom = now + 0.0045;

  // Layer 2: Dry, razor-crisp PBT keycap snap (dual high bands)
  triggerFilteredNoise(ctx, dest, buffer, bottom, 0.009, 'bandpass', 4300 * pitch, 2.8, 0.36);
  triggerFilteredNoise(ctx, dest, buffer, bottom, 0.013, 'bandpass', 2350 * pitch, 2.2, 0.34);

  // Layer 3: Signature PE-foam "marbly" ceramic pop (the expensive custom-board character)
  triggerFilteredNoise(ctx, dest, buffer, bottom, 0.016, 'bandpass', 880 * pitch, 3.8, 0.42);
  triggerTonePing(ctx, dest, bottom, 0.019, 'triangle', 760 * pitch, 420 * pitch, 0.2);

  // Layer 4: Tight, punchy gasket-mounted aluminum case thock
  triggerFilteredNoise(ctx, dest, buffer, bottom, 0.028, 'lowpass', 420 * pitch, 1.1, 0.34);
  triggerTonePing(ctx, dest, bottom, 0.038, 'sine', 195 * pitch, 68 * pitch, 0.34);
}

/**
 * Play crisp dry PBT top-housing return clack on key release.
 */
export function playKeyUp(profile = 'tactile', { isWide = false, keyIndex = 0 } = {}) {
  if (profile === 'mute') return;
  const engine = getAudioEngine();
  if (!engine) return;

  const { ctx, dest } = engine;
  const now = ctx.currentTime;
  const buffer = getNoiseBuffer(ctx);

  const pitch =
    (0.97 + ((keyIndex * 13) % 9) * 0.006) *
    (0.985 + Math.random() * 0.03) *
    (isWide ? 0.91 : 1.0);

  // Crisp dry top-out tick + subtle hollow PBT plastic pop
  triggerFilteredNoise(ctx, dest, buffer, now, 0.007, 'bandpass', 5200 * pitch, 3.0, 0.2);
  triggerFilteredNoise(ctx, dest, buffer, now + 0.001, 0.011, 'bandpass', 1480 * pitch, 3.2, 0.22);
  triggerTonePing(ctx, dest, now, 0.015, 'triangle', 460 * pitch, 240 * pitch, 0.09);
}
