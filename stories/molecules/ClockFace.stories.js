import { UI, renderTime } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/ClockFace",
  parameters: { docs: { description: { component: "Readout (clock) + date + power line. The theme may draw the time." } } },
  args: { time: "14:05", date: "Saturday, 21 November", power: "82% · charging wirelessly" },
};

export const Default = {
  render: (args, ctx) => {
    const host = document.createElement("div");
    host.className = "widget-clock"; // themes restyle the clock face inside the widget
    host.style.textAlign = ctx.globals.theme === "business" ? "left" : "center";
    const theme = { renderTime: renderTime(ctx.globals.theme) };
    host.append(UI.molecules.ClockFace(Object.assign({}, args, { render: theme && theme.renderTime })).el);
    return frame(host);
  },
};

export const NotCharging = { ...Default, args: { power: "64%" } };
