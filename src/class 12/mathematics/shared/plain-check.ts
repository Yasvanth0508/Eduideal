import {
  cardHeight,
  crossing,
  DEVICES,
  hit,
  labelsOf,
  leaderOf,
  meets,
  placeTags,
  project,
  type Box,
  type Device,
  type Piece,
  type PlainLayout,
  type PlainScene,
} from "./plain-math";

/** Everything that touches in one moment of a picture. An empty list is good. */
export function touching(
  scene: PlainScene,
  layout: PlainLayout,
  device: Device,
): string[] {
  const faults: string[] = [];
  const P = project(layout);
  const { width, height, cards } = layout;
  const lines = scene.lines
    .filter(({ thin }) => !thin)
    .map((line) => ({ ...line, piece: [P(line.from), P(line.to)] as Piece }));
  const boxes = lines
    .filter(({ id, name }) => name && cards[id])
    .map(({ id, tex, piece }) => {
      const card = cards[id];
      const high = cardHeight(device, tex);
      return {
        id,
        box: [
          card.left,
          card.top,
          card.left + card.width,
          card.top + high,
        ] as Box,
        way: leaderOf(card, high, piece),
      };
    });
  const labels = labelsOf(scene);
  const tags = placeTags(labels, layout, DEVICES[device].font);
  for (const { id, name } of lines)
    if (name && !cards[id]) faults.push(`no card for ${id}`);
  boxes.forEach(({ id, box, way }, i) => {
    if (box[0] < 0 || box[1] < 0 || box[2] > width || box[3] > height)
      faults.push(`card ${id} is outside`);
    for (const line of lines) {
      if (meets(line.piece, box)) faults.push(`card ${id} on line ${line.id}`);
      if (way && line.id !== id && !line.sweeps && crossing(way, line.piece))
        faults.push(`arrow of ${id} crosses ${line.id}`);
    }
    boxes.slice(i + 1).forEach((other) => {
      if (hit(box, other.box)) faults.push(`cards ${id} and ${other.id}`);
      if (way && other.way && crossing(way, other.way))
        faults.push(`arrows of ${id} and ${other.id}`);
    });
    boxes.forEach((other) => {
      if (way && other.id !== id && meets(way, other.box))
        faults.push(`arrow of ${id} on card ${other.id}`);
    });
    tags.forEach((tag, k) => {
      if (hit(tag, box)) faults.push(`label ${labels[k].name} on card ${id}`);
    });
  });
  tags.forEach((tag, i) => {
    if (tag[0] < 0 || tag[1] < 0 || tag[2] > width || tag[3] > height)
      faults.push(`label ${labels[i].name} is outside`);
    tags.slice(i + 1).forEach((other, k) => {
      if (hit(tag, other))
        faults.push(`labels ${labels[i].name} and ${labels[i + 1 + k].name}`);
    });
  });
  return faults;
}
