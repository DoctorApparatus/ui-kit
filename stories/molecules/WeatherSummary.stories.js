import { UI } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/WeatherSummary",
  argTypes: { icon: { control: "select", options: ["sun", "moon", "partly-day", "partly-night", "cloud", "fog", "rain", "snow", "storm"] } },
  args: { icon: "partly-day", temp: "7°", meta: "Partly cloudy · 9° / 2°", stale: false },
};

export const Default = { render: (args) => frame(UI.molecules.WeatherSummary(args).el) };
export const Stale = { ...Default, args: { stale: true } };
export const Rain = { ...Default, args: { icon: "rain", temp: "12°", meta: "Showers · 14° / 9°" } };
