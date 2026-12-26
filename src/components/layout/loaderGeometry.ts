import type { Lang } from '../../data/projects';

export const LOADER_KEY = 'cf-loader-seen';

// Single authoritative JS timeline (ms) — paced calmly for liquid smoothness
export const ANTICIPATION_END_MS = 360;
export const FILL_END_MS = 2160;
export const READY_HOLD_MS = 2400;
export const EXIT_START_MS = 3060;
export const EXIT_DURATION_MS = 920;
export const EXIT_FALLBACK_MS = 1150;
export const IGNITE_PROGRESS_TRIGGER = 0.4;

export const CX = 110;
export const CY = 110;
export const OUTER_HEX_R = 65;
export const CAVITY_HEX_R = 56.5;
export const HALO_HEX_R = 74;

// Liquid baseline vertical coordinates in SVG viewBox space (220x220)
export const LIQUID_REST_Y = 160;
export const LIQUID_FULL_Y = 43;

export const WORDMARK_CODE = ['C', 'o', 'd', 'e'] as const;
export const WORDMARK_FORGE = ['F', 'o', 'r', 'g', 'e'] as const;

export const LOADER_A11Y: Record<Lang, { loading: string; ready: string }> = {
  en: { loading: 'Loading CodeForge', ready: 'CodeForge ready' },
  km: { loading: 'កំពុងផ្ទុក CodeForge', ready: 'CodeForge រួចរាល់' },
  cn: { loading: '正在加载 CodeForge', ready: 'CodeForge 已就绪' },
};

export function buildRoundedHexPath(
  cx: number,
  cy: number,
  radius: number,
  cornerRadius: number,
): string {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 6; i++) {
    // Pointy-top hexagon starting at 12 o'clock and sweeping clockwise
    const angle = (Math.PI / 180) * (-90 + i * 60);
    pts.push([cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]);
  }

  const fmt = (n: number) => n.toFixed(2);
  let d = '';

  for (let i = 0; i < 6; i++) {
    const prev = pts[(i + 5) % 6];
    const curr = pts[i];
    const next = pts[(i + 1) % 6];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const len1 = Math.hypot(v1x, v1y);
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const len2 = Math.hypot(v2x, v2y);

    const startX = curr[0] + (v1x / len1) * cornerRadius;
    const startY = curr[1] + (v1y / len1) * cornerRadius;
    const endX = curr[0] + (v2x / len2) * cornerRadius;
    const endY = curr[1] + (v2y / len2) * cornerRadius;

    d += i === 0 ? `M ${fmt(startX)} ${fmt(startY)} ` : `L ${fmt(startX)} ${fmt(startY)} `;
    d += `Q ${fmt(curr[0])} ${fmt(curr[1])} ${fmt(endX)} ${fmt(endY)} `;
  }

  return `${d}Z`;
}

export function buildHexVertices(cx: number, cy: number, radius: number): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (-90 + i * 60);
    pts.push([cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)]);
  }
  return pts;
}

// Exact C1-continuous periodic wave curve (seamless horizontal looping)
export function buildWavePath(
  period: number,
  amp: number,
  cycles: number,
  yDepth: number,
  startX = 0,
): string {
  const q = period / 4;
  const h = period * 0.145;
  let d = `M ${startX} 0`;
  let x = startX;
  for (let i = 0; i < cycles; i++) {
    d += ` C ${(x + h).toFixed(1)} ${(-amp).toFixed(1)}, ${(x + 2 * q - h).toFixed(1)} ${(-amp).toFixed(1)}, ${(x + 2 * q).toFixed(1)} 0`;
    d += ` C ${(x + 2 * q + h).toFixed(1)} ${amp.toFixed(1)}, ${(x + period - h).toFixed(1)} ${amp.toFixed(1)}, ${(x + period).toFixed(1)} 0`;
    x += period;
  }
  if (yDepth > 0) {
    d += ` L ${x} ${yDepth} L ${startX} ${yDepth} Z`;
  }
  return d;
}

// High-resolution smooth curtain wave skirt (96 steps for crisp curves on ultrawides)
export function buildCurtainWavePath(
  width: number,
  baseHeight: number,
  cycles: number,
  amp: number,
  phaseShift: number,
  fillTop: boolean,
): string {
  const steps = 96;
  const points: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;
    const angle = t * cycles * Math.PI * 2 + phaseShift;
    const y =
      baseHeight +
      Math.sin(angle) * amp +
      Math.sin(angle * 2 - 0.75) * (amp * 0.24);
    points.push([x, y]);
  }

  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = ((prev[0] + curr[0]) / 2).toFixed(1);
    const midY = ((prev[1] + curr[1]) / 2).toFixed(1);
    d += ` Q ${prev[0].toFixed(1)} ${prev[1].toFixed(1)} ${midX} ${midY}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;

  if (fillTop) {
    d += ` L ${width} 0 L 0 0 Z`;
  }
  return d;
}

// Smooth fluid surge: soft acceleration out of anticipation, buoyant mid-flow, gentle settle
export function easeLiquidFill(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const smoother = clamped * clamped * clamped * (clamped * (clamped * 6 - 15) + 10);
  const gentleOut = 1 - Math.pow(1 - clamped, 3);
  return 0.18 * gentleOut + 0.82 * smoother;
}

export const OUTER_HEX_PATH = buildRoundedHexPath(CX, CY, OUTER_HEX_R, 10);
export const CAVITY_HEX_PATH = buildRoundedHexPath(CX, CY, CAVITY_HEX_R, 8.5);
export const HALO_HEX_PATH = buildRoundedHexPath(CX, CY, HALO_HEX_R, 12);
export const HALO_VERTICES = buildHexVertices(CX, CY, HALO_HEX_R);

export const REAR_WAVE_FILL = buildWavePath(180, 6.8, 3, 156, -180);
export const REAR_WAVE_CREST = buildWavePath(180, 6.8, 3, 0, -180);
export const FRONT_WAVE_FILL = buildWavePath(140, 7.8, 4, 156, 0);
export const FRONT_WAVE_CREST = buildWavePath(140, 7.8, 4, 0, 0);

export const CURTAIN_VIEW_W = 2880;
export const CURTAIN_VIEW_H = 140;
export const CURTAIN_PRIMARY_FILL = buildCurtainWavePath(CURTAIN_VIEW_W, 64, 4, 30, 0.2, true);
export const CURTAIN_PRIMARY_RIM = buildCurtainWavePath(CURTAIN_VIEW_W, 64, 4, 30, 0.2, false);
export const CURTAIN_BACK_FILL = buildCurtainWavePath(CURTAIN_VIEW_W, 84, 4, 20, 1.55, true);
export const CURTAIN_BACK_RIM = buildCurtainWavePath(CURTAIN_VIEW_W, 84, 4, 20, 1.55, false);

interface DropletConfig {
  id: string;
  angle: number;
  color: string;
  core: string;
  delayMs: number;
  impactDelayMs: number;
  impactX: number;
  impactY: number;
}

function makeDroplet(
  id: string,
  angle: number,
  color: string,
  core: string,
  delayMs: number,
): DropletConfig {
  const rad = (Math.PI / 180) * angle;
  // Flat face distance of pointy-top hex at R=65 is ~57px; place ripple right at bevel contact
  const r = OUTER_HEX_R - 7;
  return {
    id,
    angle,
    color,
    core,
    delayMs,
    impactDelayMs: delayMs + 403,
    impactX: Number((CX + r * Math.cos(rad)).toFixed(2)),
    impactY: Number((CY + r * Math.sin(rad)).toFixed(2)),
  };
}

// Quadrant colors match the real CodeForge hexagon ribbon geometry
export const DROPLETS: readonly DropletConfig[] = [
  makeDroplet('cyan', -58, 'var(--cf-cyan)', '#c2f7ff', 0),
  makeDroplet('emerald', 178, 'var(--cf-emerald)', '#c7ffea', 90),
  makeDroplet('lime', 118, 'var(--cf-lime)', '#eaffc4', 180),
  makeDroplet('yellow', 56, 'var(--cf-yellow)', '#fffdd1', 270),
];

export const BUBBLES = [
  { x: 82, y: 58, r: 2.6, delayMs: 120, durationMs: 1850, rise: -28 },
  { x: 96, y: 78, r: 3.7, delayMs: 340, durationMs: 2220, rise: -34 },
  { x: 112, y: 66, r: 2.9, delayMs: 580, durationMs: 1780, rise: -30 },
  { x: 126, y: 82, r: 2.3, delayMs: 220, durationMs: 2040, rise: -32 },
  { x: 138, y: 56, r: 3.2, delayMs: 760, durationMs: 1940, rise: -26 },
  { x: 104, y: 92, r: 2.2, delayMs: 440, durationMs: 2140, rise: -34 },
] as const;
