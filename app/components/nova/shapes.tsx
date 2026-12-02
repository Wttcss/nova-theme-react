/** Original frame silhouettes, drawn as two lenses and a bridge. No third-party artwork. */
export type FrameShapeName = 'round' | 'square' | 'rectangle' | 'oval' | 'aviator' | 'cat-eye';

export const FRAME_SHAPES: FrameShapeName[] = [
  'round',
  'square',
  'rectangle',
  'oval',
  'aviator',
  'cat-eye',
];

const LENS: Record<FrameShapeName, string> = {
  round: 'M20 50a28 28 0 1 0 56 0a28 28 0 1 0-56 0',
  square: 'M20 24h56v52a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z',
  rectangle: 'M18 32h60a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6z',
  oval: 'M14 50a34 24 0 1 0 68 0a34 24 0 1 0-68 0',
  aviator: 'M14 28h68c0 26-12 48-34 48S14 54 14 28z',
  'cat-eye': 'M12 40c0-10 8-16 18-16h44c6 0 10 2 8 8c-4 24-18 40-36 40S12 64 12 40z',
};

export function FrameShape({ shape, className }: { shape: FrameShapeName; className?: string }) {
  const d = LENS[shape];
  return (
    <svg
      viewBox="0 0 240 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
      <path d={d} transform="translate(124 0)" />
      <path d="M100 44c8-8 16-8 24 0" />
      <path d="M12 38L2 32M236 38l10-6" />
    </svg>
  );
}

export const SHAPE_FOR_FACE: Record<string, FrameShapeName[]> = {
  round: ['square', 'rectangle', 'cat-eye'],
  oval: ['aviator', 'round', 'square'],
  square: ['round', 'oval', 'aviator'],
  heart: ['aviator', 'oval', 'round'],
  long: ['square', 'aviator', 'cat-eye'],
};
