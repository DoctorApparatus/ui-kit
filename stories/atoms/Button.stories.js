import { UI } from "@ui-kit/host";
import { frame, row, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/Button",
  parameters: { docs: { description: { component: "Text buttons (outline, primary) and icon circles (round, solid). `act` becomes data-act for click delegation." } } },
  argTypes: {
    variant: { control: "inline-radio", options: ["outline", "primary", "round", "solid"] },
    icon: { control: "select", options: ["", "previous", "play", "pause", "next"] },
  },
  args: { variant: "primary", label: "Start", icon: "", disabled: false },
};

export const Playground = {
  render: (args) => {
    const b = UI.atoms.Button(args);
    b.el.addEventListener("click", () => console.info("[storybook] click", b.el.dataset.act || args.label));
    return frame(row(b.el));
  },
};

export const Variants = {
  render: () =>
    frame(
      row(
        cell(UI.atoms.Button({ variant: "primary", label: "Start" }).el, "primary"),
        cell(UI.atoms.Button({ variant: "outline", label: "Reset" }).el, "outline"),
        cell(UI.atoms.Button({ variant: "round", icon: "previous", ariaLabel: "Previous" }).el, "round"),
        cell(UI.atoms.Button({ variant: "solid", icon: "pause", ariaLabel: "Pause" }).el, "solid"),
        cell(UI.atoms.Button({ variant: "round", icon: "next", ariaLabel: "Next", disabled: true }).el, "round, disabled"),
      ),
    ),
};

export const BreakTone = {
  name: "Primary in a break",
  render: () => {
    const wrap = document.createElement("div");
    wrap.style.setProperty("--tone", "var(--break)");
    wrap.append(UI.atoms.Button({ variant: "primary", label: "Resume" }).el);
    return frame(row(cell(wrap, "--tone: var(--break)")));
  },
};
