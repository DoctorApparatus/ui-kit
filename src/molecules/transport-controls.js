/*
 * Molecule: TransportControls. Previous, play/pause and next.
 *   props: { playing, canPrevious, canNext }   Buttons carry data-act previous | playPause | next.
 *   atoms: Button (round, solid), Icon
 */
import { component } from "../kit.js";
import { ButtonGroup } from "./button-group.js";

export const TransportControls = component({ playing: false, canPrevious: true, canNext: true }, () => {
  const group = ButtonGroup({ buttons: [{}, {}, {}] });
  group.el.classList.add("ui-transport");
  return {
    el: group.el,
    update(p) {
      group.set({
        buttons: [
          { variant: "round", icon: "previous", act: "previous", ariaLabel: "Previous", disabled: !p.canPrevious },
          { variant: "solid", icon: p.playing ? "pause" : "play", act: "playPause", ariaLabel: "Play or pause" },
          { variant: "round", icon: "next", act: "next", ariaLabel: "Next", disabled: !p.canNext },
        ],
      });
    },
  };
});
