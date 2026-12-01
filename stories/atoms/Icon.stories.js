import { UI } from "@ui-kit/host";
import { frame, row, cell } from "../../storybook/frame.js";

const size = (icon, vmin) => {
  icon.el.style.width = icon.el.style.height = `${vmin}vmin`;
  return icon.el;
};

export default {
  title: "Atoms/Icon",
  parameters: { docs: { description: { component: "One glyph from the dock's fixed set. `line` icons are stroked (weather), `solid` icons are filled (media)." } } },
  argTypes: {
    name: { control: "select", options: UI.atoms.Icon.names },
    variant: { control: "inline-radio", options: ["line", "solid"] },
    size: { control: { type: "range", min: 3, max: 30, step: 1 } },
  },
  args: { name: "partly-day", variant: "line", size: 14 },
};

export const Playground = {
  render: ({ name, variant, size: s }) => frame(row(size(UI.atoms.Icon({ name, variant }), s))),
};

export const Weather = {
  render: () =>
    frame(row(...["sun", "moon", "partly-day", "partly-night", "cloud", "fog", "rain", "snow", "storm"].map((n) => cell(size(UI.atoms.Icon({ name: n }), 9), n)))),
};

export const Media = {
  render: () => frame(row(...["previous", "play", "pause", "next"].map((n) => cell(size(UI.atoms.Icon({ name: n, variant: "solid" }), 9), n)))),
};
