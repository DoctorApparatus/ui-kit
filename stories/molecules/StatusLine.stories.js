import { UI } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/StatusLine",
  args: { line: "6.4 W · 42 min to full", alert: "" },
};

export const Default = { render: (args) => frame(UI.molecules.StatusLine(args).el) };
export const WithAlert = { ...Default, args: { line: "5.1 W · warm 41°", alert: "80% reached · unplug to protect the battery" } };
