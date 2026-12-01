import { UI } from "@ui-kit/host";
import { frame, row, cell } from "../../storybook/frame.js";

export default {
  title: "Atoms/DueBadge",
  argTypes: { tone: { control: "inline-radio", options: ["", "late", "today"] } },
  args: { text: "Today", tone: "today" },
};

export const Playground = { render: (args) => frame(row(UI.atoms.DueBadge(args).el)) };

export const Tones = {
  render: () =>
    frame(
      row(
        cell(UI.atoms.DueBadge({ text: "2 days late", tone: "late" }).el, "late"),
        cell(UI.atoms.DueBadge({ text: "Today", tone: "today" }).el, "today"),
        cell(UI.atoms.DueBadge({ text: "Tomorrow" }).el, "upcoming"),
        cell(UI.atoms.DueBadge({ text: "12 Dec" }).el, "later"),
      ),
    ),
};
