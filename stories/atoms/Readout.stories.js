import { UI, renderTime } from "@ui-kit/host";
import { frame, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/Readout",
  parameters: { docs: { description: { component: "Large tabular number. A theme may draw it itself (`render`), like the dot matrix clock." } } },
  argTypes: { size: { control: "inline-radio", options: ["clock", "timer", "temp"] } },
  args: { text: "14:05", size: "clock" },
};

export const Playground = {
  render: (args, ctx) => {
    const theme = { renderTime: renderTime(ctx.globals.theme) };
    return frame(UI.atoms.Readout(Object.assign({}, args, { render: args.size === "clock" && theme ? theme.renderTime : null })).el);
  },
};

export const Sizes = {
  render: () =>
    frame(
      cell(UI.atoms.Readout({ size: "clock", text: "07:30" }).el, "clock"),
      cell(UI.atoms.Readout({ size: "timer", text: "24:59" }).el, "timer"),
      cell(UI.atoms.Readout({ size: "temp", text: "7°" }).el, "temp"),
    ),
};

