import { UI } from "@ui-kit/host";
import { frame, width } from "../../storybook/frame.js";

export default {
  title: "Molecules/TrackInfo",
  args: { title: "Slow Morning", subtitle: "The Quiet Rooms · Low Light" },
};

export const Default = { render: (args) => frame(width(UI.molecules.TrackInfo(args).el)) };
export const NoAccess = { ...Default, args: { title: "Media controls", subtitle: "Allow notification access in the app to see what is playing." } };
export const Nothing = { ...Default, args: { title: "Nothing playing", subtitle: "" } };
