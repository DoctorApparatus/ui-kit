import { UI } from "@ui-kit/host";
import { frame, width } from "../../storybook/frame.js";

export default {
  title: "Molecules/TimerReadout",
  args: { time: "24:59", label: "Focus 1/4", task: "Book train tickets", taskHint: "" },
};

export const WithTask = { render: (args) => frame(width(UI.molecules.TimerReadout(args).el)) };
export const Hint = { ...WithTask, args: { task: "", taskHint: "Tap a task to focus on it" } };
export const Break = {
  render: (args) => {
    const host = UI.el("div");
    host.style.setProperty("--tone", "var(--break)");
    host.append(UI.molecules.TimerReadout(args).el);
    return frame(width(host));
  },
  args: { time: "04:12", label: "Short break", task: "" },
};
