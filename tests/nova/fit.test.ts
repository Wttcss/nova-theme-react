import { describe, expect, it } from 'vitest';
import { compareSize, parseFrameSize } from '../../app/components/nova/fit';
import { FRAME_SHAPES, SHAPE_FOR_FACE } from '../../app/components/nova/shapes';

describe('parseFrameSize', () => {
  it('reads dash, slash and square-glyph formats', () => {
    expect(parseFrameSize('أسيتات 52-18-140')).toEqual({ lens: 52, bridge: 18, temple: 140 });
    expect(parseFrameSize('52 □ 18 - 140')).toEqual({ lens: 52, bridge: 18, temple: 140 });
    expect(parseFrameSize('Acetate 49/21/145')).toEqual({ lens: 49, bridge: 21, temple: 145 });
  });
  it('rejects numbers that cannot be a frame size', () => {
    expect(parseFrameSize('SKU 12-34-567')).toBeNull();
    expect(parseFrameSize('no numbers')).toBeNull();
    expect(parseFrameSize(undefined)).toBeNull();
  });
});

describe('compareSize', () => {
  it('grades each part by its own tolerance', () => {
    const rows = compareSize({ lens: 52, bridge: 18, temple: 140 }, { lens: 54, bridge: 21, temple: 150 });
    expect(rows.map((r) => r.level)).toEqual(['great', 'close', 'close']);
    expect(rows[0].diff).toBe(2);
  });
  it('flags a clearly different frame', () => {
    const rows = compareSize({ lens: 48, bridge: 16, temple: 135 }, { lens: 58, bridge: 22, temple: 150 });
    expect(rows.every((r) => r.level === 'off')).toBe(true);
  });
});

describe('shape tables', () => {
  it('every face maps to known shapes', () => {
    for (const shapes of Object.values(SHAPE_FOR_FACE)) shapes.forEach((s) => expect(FRAME_SHAPES).toContain(s));
  });
});
