import { UI } from "@ui-kit/host";
import { frame, row, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/SessionDots",
  argTypes: { count: { control: { type: "range", min: 0, max: 20, step: 1 } } },
  args: { count: 3 },
};

export const Playground = { render: (args) => frame(row(UI.atoms.SessionDots(args).el)) };

export const Counts = {
  render: () => frame(row(...[1, 3, 5, 12].map((n) => cell(UI.atoms.SessionDots({ count: n }).el, `${n}`)))),
};
