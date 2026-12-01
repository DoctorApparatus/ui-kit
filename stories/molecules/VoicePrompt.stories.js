import { UI } from "@ui-kit/host";
import { frame, width } from "../../storybook/frame.js";

export default {
  title: "Molecules/VoicePrompt",
  parameters: { docs: { description: { component: "Talk button + what is happening + the answer. `active` = microphone on (pulses), `busy` = waiting or answering." } } },
  args: { title: "Tap to talk", subtitle: "or say the wake word", active: false, busy: false, disabled: false },
};

export const Ready = {
  render: (args) => {
    const host = UI.el("section", "widget widget-voice");
    host.append(UI.molecules.VoicePrompt(args).el);
    return frame(width(host));
  },
};
export const Listening = { ...Ready, args: { title: "Listening…", subtitle: "Speak now", active: true } };
export const Answer = { ...Ready, args: { title: "Turn on the kitchen lights", subtitle: "Turned on the kitchen lights", busy: true } };
export const Waiting = { ...Ready, args: { title: "Waiting for Home Assistant", subtitle: "Add this dock in Home Assistant (ESPHome); see the app", disabled: true } };
