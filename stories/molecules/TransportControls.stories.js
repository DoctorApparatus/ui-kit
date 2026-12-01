import { UI } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/TransportControls",
  args: { playing: true, canPrevious: true, canNext: true },
};

export const Default = {
  render: (args) => {
    const c = UI.molecules.TransportControls(args);
    c.el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]");
      if (b && b.dataset.act === "playPause") c.set({ playing: !c.props.playing });
    });
    return frame(c.el);
  },
};

export const Paused = { ...Default, args: { playing: false } };
export const NoNext = { ...Default, args: { canNext: false } };
