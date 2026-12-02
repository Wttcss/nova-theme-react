export interface FrameSize {
  lens: number;
  bridge: number;
  temple: number;
}

const KEY = 'nova_frame_size';

/** Reads "52-18-140", "52 □ 18 - 140" or "52/18/140" out of any text. */
export function parseFrameSize(text?: string | null): FrameSize | null {
  if (!text) return null;
  const m = text.replace(/[□▯■]/g, ' ').match(/(\d{2})\D{1,4}(\d{2})\D{1,4}(\d{3})/);
  if (!m) return null;
  const [lens, bridge, temple] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (lens < 38 || lens > 70 || bridge < 10 || bridge > 30 || temple < 115 || temple > 160) return null;
  return { lens, bridge, temple };
}

export function loadSavedSize(): FrameSize | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FrameSize) : null;
  } catch {
    return null;
  }
}

export function saveSize(size: FrameSize) {
  try {
    localStorage.setItem(KEY, JSON.stringify(size));
  } catch {
    /* private mode: the page still works without saving */
  }
}

export type FitLevel = 'great' | 'close' | 'off';

export interface FitRow {
  part: 'lens' | 'bridge' | 'temple';
  mine: number;
  frame: number;
  diff: number;
  level: FitLevel;
}

/** Compares a frame with a saved size. Tolerances are a rule of thumb, not a measurement. */
export function compareSize(mine: FrameSize, frame: FrameSize): FitRow[] {
  const tol = { lens: [2, 4], bridge: [1, 3], temple: [5, 10] } as const;
  return (['lens', 'bridge', 'temple'] as const).map((part) => {
    const diff = frame[part] - mine[part];
    const [great, close] = tol[part];
    const a = Math.abs(diff);
    return { part, mine: mine[part], frame: frame[part], diff, level: a <= great ? 'great' : a <= close ? 'close' : 'off' };
  });
}
