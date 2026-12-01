import { UI } from "@ui-kit/host";
import { frame, row, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/ProgressRing",
  argTypes: { value: { control: { type: "range", min: 0, max: 1, step: 0.01 } } },
  args: { value: 0.35 },
};

export const Playground = { render: (args) => frame(row(UI.atoms.ProgressRing(args).el)) };

export const Steps = {
  render: () => frame(row(...[0, 0.25, 0.5, 0.75, 1].map((v) => cell(UI.atoms.ProgressRing({ value: v }).el, `${v * 100}%`)))),
};
