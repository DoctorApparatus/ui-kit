import { UI } from "@ui-kit/host";
import { frame, width } from "../../storybook/frame.js";

const list = (...rows) => {
  const ul = UI.el("ul", "ui-task-list");
  ul.append(...rows.map((r) => UI.molecules.TaskRow(r).el));
  const host = UI.el("section", "widget widget-tasks"); // lets the themes' task-row styles apply
  host.append(ul);
  return frame(width(host));
};

export default {
  title: "Molecules/TaskRow",
  parameters: { docs: { description: { component: "Title + SessionDots + DueBadge. With an id the row is tappable to focus the task." } } },
  argTypes: { tone: { control: "inline-radio", options: ["", "late", "today"] }, sessions: { control: { type: "range", min: 0, max: 12 } } },
  args: { title: "Book train tickets", dueText: "Today", tone: "today", sessions: 0, focused: false },
};

export const Playground = {
  render: ({ title, dueText, tone, sessions, focused }) => list({ title, due: { text: dueText, tone }, sessions, focused, id: focused ? "1" : "" }),
};

export const States = {
  render: () =>
    list(
      { title: "Reply to Anna", due: { text: "Yesterday", tone: "late" } },
      { title: "Book train tickets", due: { text: "Today", tone: "today" }, id: "2", focused: true, sessions: 2 },
      { title: "Water the plants", due: { text: "Tomorrow" }, sessions: 7, id: "3" },
      { title: "A very long task title that does not fit on one line and has to be cut", due: { text: "Wed" } },
      { title: "Read a book", due: { text: "" } },
    ),
};
