import Link from "./SafeLink";
import { NEST_BOXES, buildPlan, inches, millimeters, span, type NestBox } from "../../data/nest-boxes";
import { isBirdhousePublished } from "../../lib/indexing";
import { SITE, URL_REGISTRY } from "../../lib/url-registry";

export const FWS_URL = "https://www.gutenberg.org/ebooks/61796";
const INK = "#1a2e1f", MUTED = "#5e7a65", WOOD = "#f3e6cf", EDGE = "#8a6a3b", GREEN = "#2e7d46";

/** Front and cut-away side view of the box, to one scale, drawn from the dimensions. */
export function BirdhousePlan({ box, keyword }: { box: NestBox; keyword: string }) {
  const p = buildPlan(box);
  const outer = p.width + 1.5, outerDepth = p.depth + 1.5;
  const tall = p.height + p.rise + 2;
  const W = 760, H = 430, top = 46, bottom = 60;
  const scale = Math.min((H - top - bottom) / tall, 250 / Math.max(outer + 4, outerDepth + 4));
  const base = H - bottom;
  const fx = 200 - (outer * scale) / 2;
  const sx = 540 - (outerDepth * scale) / 2;
  const s = (x: number) => x * scale;
  const dim = (x1: number, y1: number, x2: number, y2: number, text: string, tx: number, ty: number, anchor: "start" | "middle" | "end") => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth="1" markerStart="url(#tick)" markerEnd="url(#tick)" />
      <text x={tx} y={ty} textAnchor={anchor} fontSize="13" fontWeight="600" fill={INK}>{text}</text>
    </g>
  );
  const holeY = base - s(p.hole);
  return (
    <figure className="season-curve plan-figure">
      <div className="plan-scroll"><svg role="img" aria-label={`${keyword}: front view with a ${inches(box.entrance)}-inch entrance hole centered ${inches(p.hole)} inches above the lower edge, and side view of a box ${inches(p.depth)} inches deep and ${inches(p.height)} inches high at the front`} width={W} height={H} viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg">
        <title>{`${box.bird} house plan`}</title>
        <defs><marker id="tick" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6"><circle cx="3" cy="3" r="2" fill={MUTED} /></marker></defs>
        <text x="200" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Front</text>
        <text x="540" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>Side, cut open</text>
        {/* Front view */}
        <rect x={fx - s(2)} y={base - s(p.height + 0.75)} width={s(outer + 4)} height={s(0.75)} fill={EDGE} />
        <rect x={fx} y={base - s(p.height)} width={s(outer)} height={s(p.height)} fill={WOOD} stroke={EDGE} strokeWidth="1.5" />
        <circle cx={200} cy={holeY} r={s(box.entrance / 2)} fill={INK} />
        {dim(fx, base + 16, fx + s(outer), base + 16, `${inches(outer)}" outside, ${inches(p.width)}" inside`, 200, base + 36, "middle")}
        {dim(fx - 16, base, fx - 16, holeY, `${inches(p.hole)}"`, fx - 24, (base + holeY) / 2 + 4, "end")}
        <line x1={200 + s(box.entrance / 2)} y1={holeY} x2={fx + s(outer) + 18} y2={holeY} stroke={GREEN} strokeWidth="1" />
        <text x={fx + s(outer) + 22} y={holeY + 4} fontSize="13" fontWeight="700" fill={GREEN}>{`${inches(box.entrance)}" hole`}</text>
        {/* Side view, front of the box to the left */}
        <path d={`M${sx} ${base}V${base - s(p.height)}L${sx + s(outerDepth)} ${base - s(p.height + p.rise)}V${base}Z`} fill={WOOD} stroke={EDGE} strokeWidth="1.5" />
        <path d={`M${sx + s(0.75)} ${base - s(p.floorTop)}V${base - s(p.height + 0.15)}L${sx + s(outerDepth - 0.75)} ${base - s(p.height + p.rise - 0.15)}V${base - s(p.floorTop)}Z`} fill="#ffffff" stroke={EDGE} strokeWidth="1" />
        <path d={`M${sx - s(3)} ${base - s(p.height - 0.75 * (p.rise / p.depth) * 4)}L${sx + s(outerDepth)} ${base - s(p.height + p.rise)}l0 ${-s(0.75)}L${sx - s(3)} ${base - s(p.height + 0.75 - 0.75 * (p.rise / p.depth) * 4)}Z`} fill={EDGE} />
        <line x1={sx} x2={sx + s(0.75)} y1={holeY - s(box.entrance / 2)} y2={holeY - s(box.entrance / 2)} stroke={INK} strokeWidth="1.5" />
        <line x1={sx} x2={sx + s(0.75)} y1={holeY + s(box.entrance / 2)} y2={holeY + s(box.entrance / 2)} stroke={INK} strokeWidth="1.5" />
        {dim(sx + s(0.75), base + 16, sx + s(outerDepth - 0.75), base + 16, `${inches(p.depth)}" inside`, sx + s(outerDepth / 2), base + 36, "middle")}
        {dim(sx + s(outerDepth) + 16, base, sx + s(outerDepth) + 16, base - s(p.height + p.rise), `${inches(p.height + p.rise)}" back`, sx + s(outerDepth) + 24, base - s(p.height / 2), "start")}
        {dim(sx - 16 - s(0), base, sx - 16, base - s(p.height - 1.2), `${inches(p.height)}" front`, sx - 24, base - s(p.height / 2), "end")}
      </svg></div>
      <figcaption>
        Not a photograph of a built box: a plan to scale in ¾-inch boards. Hole and wall heights are measured from the lower edge of the front. Drawing: {SITE.brand}, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer license" target="_blank">CC BY 4.0</a>, from dimensions in the U.S. Fish and Wildlife Service booklet <a href={FWS_URL} rel="noopener noreferrer" target="_blank">For the Birds</a>, public domain.
      </figcaption>
    </figure>
  );
}

/** What the federal table says, in inches and millimeters. */
export function DimensionsTable({ box }: { box: NestBox }) {
  const mm = ([low, high]: [number, number]) => (low === high ? `${millimeters(low)}` : `${millimeters(low)}–${millimeters(high)}`);
  const rows: [string, string][] = [
    ["Hole", `${inches(box.entrance)} in (${millimeters(box.entrance)} mm)`],
    ["Floor", `${inches(box.floor[0])} × ${inches(box.floor[1])} in (${millimeters(box.floor[0])} × ${millimeters(box.floor[1])} mm)`],
    ["Height", `${span(box.boxHeight)} in (${mm(box.boxHeight)} mm)`],
    ["Floor to hole", `${span(box.entranceHeight)} in (${mm(box.entranceHeight)} mm)`],
    ["Mount at", `${box.placement[0]}–${box.placement[1]} ft`],
  ];
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption>Federal row “{box.row}”</caption>
        <tbody>{rows.map(([part, value]) => <tr key={part}><th scope="row">{part}</th><td>{value}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

/** The six pieces laid side by side at one scale, with the size to cut under each. */
export function CutList({ box }: { box: NestBox }) {
  const p = buildPlan(box);
  const outer = p.width + 1.5, roof: [number, number] = [outer + 4, p.depth + 4.5];
  const back = p.height + p.rise;
  const parts = [
    { name: "Front", w: outer, h: p.height, size: `${inches(outer)} × ${inches(p.height)}"` },
    { name: "Back", w: outer, h: back, size: `${inches(outer)} × ${inches(back)}"` },
    { name: "Side, cut two", w: p.depth, h: back, size: `${inches(p.depth)} × ${inches(p.height)}" to ${inches(back)}"` },
    { name: "Floor", w: p.width, h: p.depth, size: `${inches(p.width)} × ${inches(p.depth)}"` },
    { name: "Roof", w: roof[0], h: roof[1], size: `${inches(roof[0])} × ${inches(roof[1])}"` },
  ];
  const tallest = Math.max(...parts.map((x) => x.h));
  const scale = Math.min(230 / tallest, 600 / parts.reduce((sum, x) => sum + x.w, 0));
  const cells = parts.map((x) => Math.max(x.w * scale, 118) + 22);
  const W = Math.ceil(cells.reduce((a, b) => a + b, 0)), base = Math.ceil(tallest * scale) + 14;
  return (
    <figure className="season-curve plan-figure">
      <div className="plan-scroll"><svg role="img" aria-label={`Pieces to cut for the ${box.bird} box, in inches: ${parts.map((x) => `${x.name.toLowerCase()} ${x.size.replace(/"/g, "")}`).join("; ")}`} width={W} height={base + 50} viewBox={`0 0 ${W} ${base + 50}`} xmlns="http://www.w3.org/2000/svg">
        <title>{`${box.bird} box, pieces to cut`}</title>
        {parts.map((x, i) => {
          const cx = cells.slice(0, i).reduce((a, b) => a + b, 0) + cells[i] / 2;
          const l = cx - (x.w * scale) / 2, r = cx + (x.w * scale) / 2, t = base - x.h * scale;
          const cut = 0.5 * scale;
          const d = x.name === "Floor" ? `M${l + cut} ${t}H${r - cut}L${r} ${t + cut}V${base - cut}L${r - cut} ${base}H${l + cut}L${l} ${base - cut}V${t + cut}Z`
            : x.name.startsWith("Side") ? `M${l} ${base}V${base - p.height * scale}L${r} ${t}V${base}Z` : `M${l} ${base}V${t}H${r}V${base}Z`;
          return (
            <g key={x.name}>
              <path d={d} fill={WOOD} stroke={EDGE} strokeWidth="1.5" />
              {x.name === "Front" && <circle cx={cx} cy={base - p.hole * scale} r={(box.entrance / 2) * scale} fill={INK} />}
              <text x={cx} y={base + 20} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{x.name}</text>
              <text x={cx} y={base + 38} textAnchor="middle" fontSize="13" fill={INK}>{x.size}</text>
            </g>
          );
        })}
      </svg></div>
      <figcaption>Pieces for the box drawn on this page, in ¾-inch stock and at one scale. Floor corners are cut off for drainage. Drawing: {SITE.brand}, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer license" target="_blank">CC BY 4.0</a>.</figcaption>
    </figure>
  );
}

/** Every box in the federal table, smallest entrance first; birds with a page are links. */
export function SizeChart() {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption>Nest box dimensions by bird, U.S. Fish and Wildlife Service</caption>
        <thead><tr><th scope="col">Bird</th><th scope="col">Hole (in)</th><th scope="col">Floor (in)</th><th scope="col">Box height (in)</th><th scope="col">Hole above floor (in)</th><th scope="col">Mount at (ft)</th></tr></thead>
        <tbody>
          {[...NEST_BOXES].sort((a, b) => a.entrance - b.entrance || a.bird.localeCompare(b.bird)).map((b) => (
            <tr key={b.slug}>
              <th scope="row">{isBirdhousePublished(b.slug) ? <Link href={URL_REGISTRY.birdhouses.detail(b.slug)}>{b.bird} house</Link> : b.bird}</th>
              <td>{inches(b.entrance)}</td><td>{inches(b.floor[0])} × {inches(b.floor[1])}</td><td>{span(b.boxHeight)}</td><td>{span(b.entranceHeight)}</td><td>{b.placement[0]}–{b.placement[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const HOLES: [number, string][] = [[1.125, "Chickadee"], [1.25, "House Wren"], [1.5, "Bluebird"], [1.75, "Great Crested"], [2.25, "Purple Martin"], [2.5, "Flicker"], [3, "Screech-Owl"], [4, "Wood Duck"], [6, "Barn Owl"]];

/** Entrance holes drawn to one scale, standing on a common line. */
export function HoleSizes({ keyword }: { keyword: string }) {
  const scale = 27, gap = 34, left = 24, base = 190;
  const placed = HOLES.map(([size, name], i) => ({ size, name, x: left + HOLES.slice(0, i).reduce((sum, [s]) => sum + Math.max(s * scale, 56) + gap - 14, 0) + Math.max(size * scale, 56) / 2 }));
  const last = placed[placed.length - 1];
  const W = Math.ceil(last.x + (last.size * scale) / 2 + left);
  return (
    <figure className="season-curve plan-figure">
      <div className="plan-scroll"><svg role="img" aria-label={`${keyword}: nine entrance holes drawn to one scale, from 1⅛ inches for chickadees to 6 inches for the Barn Owl`} width={W} height={250} viewBox={`0 0 ${W} 250`} xmlns="http://www.w3.org/2000/svg">
        <title>Birdhouse entrance holes to scale</title>
        <line x1={left / 2} x2={W - left / 2} y1={base} y2={base} stroke={EDGE} strokeWidth="2" />
        {placed.map((h) => (
          <g key={h.name}>
            <circle cx={h.x} cy={base - (h.size * scale) / 2} r={(h.size * scale) / 2} fill={WOOD} stroke={INK} strokeWidth="1.5" />
            <text x={h.x} y={base + 20} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{`${inches(h.size)}"`}</text>
            <text x={h.x} y={base + 38} textAnchor="middle" fontSize="11" fill={MUTED}>{h.name}</text>
          </g>
        ))}
      </svg></div>
      <figcaption>Entrance holes at one scale. Drawing: {SITE.brand}, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer license" target="_blank">CC BY 4.0</a>, from the U.S. Fish and Wildlife Service table in <a href={FWS_URL} rel="noopener noreferrer" target="_blank">For the Birds</a>, public domain.</figcaption>
    </figure>
  );
}
