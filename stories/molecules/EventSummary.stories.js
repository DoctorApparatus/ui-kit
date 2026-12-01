import { UI } from "@ui-kit/host";
import { frame } from "../../storybook/frame.js";

export default {
  title: "Molecules/EventSummary",
  args: { when: "in 40 min", title: "Team standup", location: "Room 4" },
};

export const Default = {
  render: (args) => {
    const host = UI.el("div");
    host.style.textAlign = "center";
    host.append(UI.molecules.EventSummary(args).el);
    return frame(host);
  },
};
export const Now = { ...Default, args: { when: "Now · until 15:00", title: "Dentist", location: "" } };
export const AllDay = { ...Default, args: { when: "Tomorrow", title: "Anna's birthday", location: "" } };
