import { UI } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/ButtonGroup",
  args: {
    buttons: [
      { variant: "primary", act: "toggle", label: "Start" },
      { variant: "outline", act: "reset", label: "Reset" },
      { variant: "outline", act: "skip", label: "Skip" },
    ],
  },
};

export const TimerControls = {
  render: (args) => {
    const host = UI.el("div");
    host.style.setProperty("--tone", "var(--focus)");
    host.append(UI.molecules.ButtonGroup(args).el);
    return frame(host);
  },
};
