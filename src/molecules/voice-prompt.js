/*
 * Molecule: VoicePrompt. A talk button with two lines next to it: what is happening (or what was
 * said) and the answer / a hint.
 *   props: { title, subtitle, active, busy, disabled }
 *     active    the microphone is on: filled button that pulses, data-act="stop"
 *     busy      waiting for or playing the answer: button shows "stop", data-act="stop"
 *     otherwise data-act="talk"
 *   atoms: Button (round / solid), Icon
 */
import { style, el, component } from "../kit.js";
import { Button } from "../atoms/button.js";

style("voice-prompt", `
  .ui-voice { display: flex; align-items: center; gap: calc(3 * var(--ui-unit, 1vmin)); }
  .ui-voice .lines { flex: 1; min-width: 0; }
  .ui-voice .title { font-size: calc(4.4 * var(--ui-unit, 1vmin)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ui-voice .sub { font-size: calc(3 * var(--ui-unit, 1vmin)); opacity: 0.6; margin-top: calc(0.6 * var(--ui-unit, 1vmin)); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .ui-voice .sub:empty { display: none; }
  .ui-voice.active button.ui-button { animation: ui-voice-pulse 1.4s ease-in-out infinite; }
  @keyframes ui-voice-pulse { 0%, 100% { box-shadow: 0 0 0 0 var(--line-strong); } 50% { box-shadow: 0 0 0 calc(2 * var(--ui-unit, 1vmin)) transparent; } }
`);

export const VoicePrompt = component({ title: "", subtitle: "", active: false, busy: false, disabled: false }, () => {
  const root = el("div", "ui-voice");
  const button = Button({ variant: "round", icon: "mic", act: "talk", ariaLabel: "Talk to Home Assistant" });
  const lines = el("div", "lines");
  const title = el("div", "title");
  const sub = el("div", "sub");
  lines.append(title, sub);
  root.append(button.el, lines);
  return {
    el: root,
    update(p) {
      const stop = p.active || p.busy;
      button.set({
        variant: p.active ? "solid" : "round",
        icon: stop ? "stop" : "mic",
        act: stop ? "stop" : "talk",
        ariaLabel: stop ? "Stop" : "Talk to Home Assistant",
        disabled: !!p.disabled,
      });
      root.classList.toggle("active", !!p.active);
      title.textContent = p.title; // textContent: transcripts and answers are untrusted text
      sub.textContent = p.subtitle;
    },
  };
});
