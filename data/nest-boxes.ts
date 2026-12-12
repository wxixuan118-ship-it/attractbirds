/**
 * Nest box dimensions from the U.S. Fish & Wildlife Service booklet "For the
 * Birds" (2001), a work of the federal government and in the public domain.
 * Text checked against Project Gutenberg #61796.
 *
 * Inches unless noted. `entranceHeight` is the height of the hole above the floor;
 * `placement` is feet above the ground. Ranges are [low, high].
 */
export type NestBox = {
  /** URL slug; only birds on the publish list in lib/indexing.ts get a page. */
  slug: string;
  bird: string;
  scientificName: string;
  /** Row of the booklet's table the figures come from. */
  row: string;
  floor: [number, number];
  boxHeight: [number, number];
  entranceHeight: [number, number];
  /** Diameter of a round entrance. */
  entrance: number;
  placement: [number, number];
};

const box = (slug: string, bird: string, scientificName: string, row: string, floor: [number, number], boxHeight: [number, number], entranceHeight: [number, number], entrance: number, placement: [number, number]): NestBox => ({ slug, bird, scientificName, row, floor, boxHeight, entranceHeight, entrance, placement });

export const NEST_BOXES: NestBox[] = [
  box("eastern-bluebird", "Eastern Bluebird", "Sialia sialis", "Eastern & Western Bluebirds", [5, 5], [8, 12], [6, 10], 1.5, [4, 6]),
  box("western-bluebird", "Western Bluebird", "Sialia mexicana", "Eastern & Western Bluebirds", [5, 5], [8, 12], [6, 10], 1.5, [4, 6]),
  box("mountain-bluebird", "Mountain Bluebird", "Sialia currucoides", "Mountain Bluebird", [5, 5], [8, 12], [6, 10], 1.5, [4, 6]),
  box("black-capped-chickadee", "Black-capped Chickadee", "Poecile atricapillus", "Chickadee", [4, 4], [8, 10], [6, 8], 1.125, [4, 15]),
  box("carolina-chickadee", "Carolina Chickadee", "Poecile carolinensis", "Chickadee", [4, 4], [8, 10], [6, 8], 1.125, [4, 15]),
  box("tufted-titmouse", "Tufted Titmouse", "Baeolophus bicolor", "Titmouse", [4, 4], [10, 12], [6, 10], 1.25, [5, 15]),
  box("ash-throated-flycatcher", "Ash-throated Flycatcher", "Myiarchus cinerascens", "Ash-throated Flycatcher", [6, 6], [8, 12], [6, 10], 1.5, [5, 15]),
  box("great-crested-flycatcher", "Great Crested Flycatcher", "Myiarchus crinitus", "Great Crested Flycatcher", [6, 6], [8, 12], [6, 10], 1.75, [5, 15]),
  box("red-breasted-nuthatch", "Red-breasted Nuthatch", "Sitta canadensis", "Brown-headed/Pygmy/Red-breasted Nuthatch", [4, 4], [8, 10], [6, 8], 1.25, [5, 15]),
  box("white-breasted-nuthatch", "White-breasted Nuthatch", "Sitta carolinensis", "White-breasted Nuthatch", [4, 4], [8, 10], [6, 8], 1.375, [5, 15]),
  box("prothonotary-warbler", "Prothonotary Warbler", "Protonotaria citrea", "Prothonotary Warbler", [5, 5], [6, 6], [4, 5], 1.125, [4, 8]),
  box("purple-martin", "Purple Martin", "Progne subis", "Purple Martin", [6, 6], [6, 6], [1, 2], 2.25, [6, 20]),
  box("tree-swallow", "Tree Swallow", "Tachycineta bicolor", "Tree and Violet-Green Swallows", [5, 5], [6, 8], [4, 6], 1.5, [5, 15]),
  box("violet-green-swallow", "Violet-green Swallow", "Tachycineta thalassina", "Tree and Violet-Green Swallows", [5, 5], [6, 8], [4, 6], 1.5, [5, 15]),
  box("downy-woodpecker", "Downy Woodpecker", "Dryobates pubescens", "Downy Woodpecker", [4, 4], [8, 10], [6, 8], 1.25, [5, 15]),
  box("hairy-woodpecker", "Hairy Woodpecker", "Dryobates villosus", "Hairy Woodpecker", [6, 6], [12, 15], [9, 12], 1.5, [8, 20]),
  box("northern-flicker", "Northern Flicker", "Colaptes auratus", "Northern Flicker", [7, 7], [16, 18], [14, 16], 2.5, [6, 20]),
  box("red-headed-woodpecker", "Red-headed Woodpecker", "Melanerpes erythrocephalus", "Red-Headed Woodpecker", [6, 6], [12, 15], [9, 12], 2, [10, 20]),
  box("bewicks-wren", "Bewick's Wren", "Thryomanes bewickii", "Bewick's/House Wrens", [4, 4], [6, 8], [4, 6], 1.25, [5, 10]),
  box("house-wren", "House Wren", "Troglodytes aedon", "Bewick's/House Wrens", [4, 4], [6, 8], [4, 6], 1.25, [5, 10]),
  box("carolina-wren", "Carolina Wren", "Thryothorus ludovicianus", "Carolina Wren", [4, 4], [6, 8], [4, 6], 1.5, [5, 10]),
  box("barn-owl", "Barn Owl", "Tyto alba", "Barn Owl", [10, 18], [15, 18], [4, 4], 6, [12, 18]),
  box("eastern-screech-owl", "Eastern Screech-Owl", "Megascops asio", "Screech-Owl and Kestrel", [8, 8], [12, 15], [9, 12], 3, [10, 30]),
  box("american-kestrel", "American Kestrel", "Falco sparverius", "Screech-Owl and Kestrel", [8, 8], [12, 15], [9, 12], 3, [10, 30]),
  box("wood-duck", "Wood Duck", "Aix sponsa", "Wood Duck", [10, 18], [10, 24], [12, 16], 4, [10, 20]),
];

export const NEST_BOX_BY_SLUG: Readonly<Record<string, NestBox>> = Object.fromEntries(NEST_BOXES.map((b) => [b.slug, b]));

const EIGHTHS = ["", "⅛", "¼", "⅜", "½", "⅝", "¾", "⅞"];
/** 1.125 → "1⅛", 6 → "6". */
export function inches(value: number): string {
  const whole = Math.floor(value), part = EIGHTHS[Math.round((value - whole) * 8)];
  return whole || !part ? `${whole}${part}` : part;
}
export const span = ([low, high]: [number, number]) => (low === high ? inches(low) : `${inches(low)}–${inches(high)}`);
export const millimeters = (value: number) => Math.round(value * 25.4);

/** Thickness of a nominal 1-inch board. */
const BOARD = 0.75;
const ROOF_FRONT = 3, ROOF_SIDE = 2;

/**
 * Our own build: inside sizes from the table (the middle of each range), ¾-inch
 * boards, a roof that falls 1 inch in 4 to the front and overhangs it by 3 inches.
 * Front and back cover the edges of the sides; the floor sits between all four,
 * raised ¼ inch.
 */
export function buildPlan(b: NestBox) {
  const half = (x: number) => Math.round(x * 2) / 2;
  const [width, depth] = b.floor;
  const height = Math.max(half((b.boxHeight[0] + b.boxHeight[1]) / 2), half((b.entranceHeight[0] + b.entranceHeight[1]) / 2 + b.entrance / 2 + 1));
  // The floor's upper face is an inch up (¼ inch recess, ¾ inch board); the shallow warbler box has it flush.
  const floorTop = b.slug === "prothonotary-warbler" ? BOARD : BOARD + 0.25;
  // Center of the hole, measured from the lower edge of the front. The table counts from the floor, so where the
  // middle of its range leaves no room for the floor, the hole moves up by the floor's height.
  const middle = half((b.entranceHeight[0] + b.entranceHeight[1]) / 2);
  // Barn Owl chicks tumble out of a hole 4 inches up (Barn Owl Trust; Barn Owl Box Company), so ours sits near the top.
  const hole = b.slug === "barn-owl" ? height - 4 : middle - floorTop >= b.entranceHeight[0] ? middle : middle + floorTop;
  const rise = half(depth / 4);
  const outer = width + 2 * BOARD;
  return {
    width, depth, height, hole, floorTop, rise,
    pieces: [
      { name: "Front", count: 1, size: `${inches(outer)} × ${inches(height)}`, note: `${inches(b.entrance)}-inch hole, its center ${inches(hole)} inches from the lower edge` },
      { name: "Back", count: 1, size: `${inches(outer)} × ${inches(height + rise)}`, note: "Add length if you want a mounting strip" },
      { name: "Sides", count: 2, size: `${inches(depth)} × ${inches(height)} at the front edge, ${inches(height + rise)} at the back`, note: "Hinge one for cleaning" },
      { name: "Floor", count: 1, size: `${inches(width)} × ${inches(depth)}`, note: "Corners cut off for drainage" },
      { name: "Roof", count: 1, size: `${inches(outer + 2 * ROOF_SIDE)} × ${inches(depth + 2 * BOARD + ROOF_FRONT)}`, note: "Bevel the back edge to meet the wall" },
    ],
  };
}
