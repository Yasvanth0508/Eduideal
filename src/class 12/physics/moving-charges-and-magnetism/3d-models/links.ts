import type { ModelLinks } from "../../shared/lesson";

/** Models opened from each lesson section. */
export const modelLinks: ModelLinks = {
  "1.1": [
    {
      slug: "compass-and-wire",
      mode: "oersted",
      label: "Oersted's experiment",
    },
  ],
  "1.2": [
    { slug: "compass-and-wire", mode: "snow", label: "SNOW and the swimmer" },
  ],
  "1.3": [
    { slug: "field-sources", mode: "wire", label: "Current in a wire" },
    { slug: "field-sources", mode: "charge", label: "Moving charge" },
  ],
  "2.1": [{ slug: "field-sources", mode: "magnet", label: "Bar magnet" }],
  "2.2": [
    { slug: "field-sources", mode: "magnet", label: "Field and test pole" },
  ],
  "2.5": [
    { slug: "right-hand-rules", mode: "wire", label: "Hold a wire" },
    { slug: "right-hand-rules", mode: "loop", label: "Hold a loop" },
  ],
  "3.1": [{ slug: "biot-savart", label: "One current element" }],
  "3.2": [{ slug: "biot-savart", mode: "element", label: "Direction of dB" }],
  "4.1": [{ slug: "wire-angles", label: "The two angles" }],
  "4.2": [{ slug: "wire-angles", mode: "angles", label: "Endless wire" }],
  "4.3": [
    {
      slug: "right-hand-rules",
      mode: "wire",
      label: "Clockwise or anticlockwise",
    },
  ],
  "5.1": [{ slug: "loop-field", mode: "centre", label: "Field at the centre" }],
  "5.2": [{ slug: "loop-field", mode: "axis", label: "Field on the axis" }],
  "6.1": [{ slug: "ampere-walk", label: "Walk round the current" }],
  "6.2": [{ slug: "ampere-walk", mode: "walk", label: "One wire in a circle" }],
  "6.3": [
    { slug: "ampere-walk", mode: "walk", label: "Straight wire" },
    { slug: "current-cylinders", mode: "hollow", label: "Hollow cylinder" },
    { slug: "current-cylinders", mode: "solid", label: "Solid cylinder" },
  ],
  "7.1": [{ slug: "solenoid-field", mode: "field", label: "A long coil" }],
  "7.2": [
    { slug: "solenoid-field", mode: "field", label: "Field inside" },
    { slug: "solenoid-field", mode: "path", label: "Ampère's rectangle" },
  ],
  "7.3": [
    { slug: "toroid-bend", mode: "bend", label: "Bend the coil" },
    { slug: "toroid-bend", mode: "probe", label: "Where is the field?" },
  ],
  "8.1": [
    { slug: "force-on-a-charge", mode: "force", label: "Force on a charge" },
  ],
  "8.2": [{ slug: "force-on-a-charge", mode: "hand", label: "Left hand rule" }],
  "8.3": [
    { slug: "circle-and-helix", mode: "circle", label: "Circular motion" },
    { slug: "circle-and-helix", mode: "helix", label: "Helix" },
  ],
  "8.4": [{ slug: "velocity-filter", label: "Two forces fight" }],
  "8.5": [
    { slug: "velocity-filter", mode: "filter", label: "Velocity filter" },
  ],
  "9.1": [{ slug: "wire-in-a-field", mode: "wire", label: "Jumping wire" }],
  "9.2": [{ slug: "parallel-currents", label: "Field at the neighbour" }],
  "9.3": [
    { slug: "parallel-currents", mode: "wires", label: "Attract or repel" },
  ],
  "9.4": [{ slug: "parallel-currents", mode: "wires", label: "The ampere" }],
  "10.1": [
    { slug: "loop-in-a-field", mode: "loop", label: "Torque on a loop" },
    { slug: "loop-in-a-field", mode: "atom", label: "Electron as a loop" },
  ],
  "10.2": [
    { slug: "radial-field", mode: "flat", label: "Flat poles" },
    { slug: "radial-field", mode: "radial", label: "Curved poles" },
  ],
  "10.3": [
    {
      slug: "moving-coil-galvanometer",
      mode: "meter",
      label: "Galvanometer at work",
    },
  ],
  "10.4": [{ slug: "meter-maker", mode: "ammeter", label: "Shunt" }],
  "10.5": [{ slug: "meter-maker", mode: "ammeter", label: "Make an ammeter" }],
  "10.6": [
    { slug: "meter-maker", mode: "voltmeter", label: "Make a voltmeter" },
  ],
};
