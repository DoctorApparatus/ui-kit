import { UI } from "@ui-kit/host";
import { frame, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/Eyebrow",
  argTypes: { variant: { control: "inline-radio", options: ["section", "meta"] } },
  args: { text: "Upcoming · 6 open", variant: "section" },
};

export const Playground = { render: (args) => frame(UI.atoms.Eyebrow(args).el) };

export const Variants = {
  render: () =>
    frame(
      cell(UI.atoms.Eyebrow({ variant: "section", text: "Upcoming · 6 open" }).el, "section (h2)"),
      cell(UI.atoms.Eyebrow({ variant: "meta", text: "in 40 min" }).el, "meta"),
    ),
};
