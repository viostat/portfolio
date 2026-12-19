/*
 * Optional interface sounds. Off by default; never plays until the visitor turns it on.
 * Sounds are synthesised (a few milliseconds of filtered noise, like a pencil tick or a
 * page touch), so there are no audio files to download.
 */

const KEY = 'ae-sound';
let ctx: AudioContext | null = null;
let enabled = false;

try {
  enabled = localStorage.getItem(KEY) === 'on';
} catch {
  enabled = false;
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

type Kind = 'tick' | 'paper' | 'soft';

export function play(kind: Kind = 'tick') {
  if (!enabled) return;
  const ac = audio();
  if (!ac) return;
  const dur = kind === 'paper' ? 0.09 : kind === 'soft' ? 0.035 : 0.022;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const t = i / len;
    const env = kind === 'paper' ? Math.sin(Math.PI * t) ** 2 : (1 - t) ** 3;
    data[i] = (Math.random() * 2 - 1) * env;
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = kind === 'paper' ? 2400 : kind === 'soft' ? 1800 : 3600;
  filter.Q.value = kind === 'paper' ? 0.6 : 1.4;
  const gain = ac.createGain();
  gain.gain.value = kind === 'paper' ? 0.05 : 0.07;
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start();
}

function sync(btn: HTMLButtonElement) {
  btn.setAttribute('aria-pressed', String(enabled));
  btn.title = `Interface sounds (${enabled ? 'on' : 'off'})`;
}

function init() {
  const btn = document.querySelector<HTMLButtonElement>('.sound-toggle');
  if (btn) {
    sync(btn);
    btn.addEventListener('click', () => {
      enabled = !enabled;
      try {
        localStorage.setItem(KEY, enabled ? 'on' : 'off');
      } catch {
        /* storage unavailable: keep the setting for this page only */
      }
      sync(btn);
      play('soft');
    });
  }
  // A quiet tick when a link is pressed (pointerdown fires before navigation starts).
  document.addEventListener('pointerdown', (e) => {
    if (!enabled) return;
    const a = (e.target as HTMLElement | null)?.closest('a');
    if (a) play(a.closest('.paper-card') ? 'paper' : 'tick');
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

(window as unknown as { __aeSound: typeof play }).__aeSound = play;
