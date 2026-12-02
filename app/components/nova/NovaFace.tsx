import { memo, useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { FrameShape, SHAPE_FOR_FACE } from './shapes';
import { useReveal } from './useReveal';

export const FACES = ['round', 'oval', 'square', 'heart', 'long'] as const;

export function FaceIcon({ face }: { face: (typeof FACES)[number] }) {
  const d: Record<string, string> = {
    round: 'M50 12a34 34 0 1 0 .01 0z',
    oval: 'M50 8c20 0 30 20 30 42S70 92 50 92 20 72 20 50 30 8 50 8z',
    square: 'M24 14h52a6 6 0 0 1 6 6v54a22 22 0 0 1-22 20H40a22 22 0 0 1-22-20V20a6 6 0 0 1 6-6z',
    heart: 'M18 22c10-12 54-12 64 0 4 22-6 46-32 72C24 68 14 44 18 22z',
    long: 'M50 4c18 0 28 14 28 36 0 28-10 56-28 56S22 68 22 40C22 18 32 4 50 4z',
  };
  return (
    <svg viewBox="0 0 100 100" className="n-face-icon" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
      <path d={d[face]} />
    </svg>
  );
}

export const NovaFace = memo(function NovaFace({ data }: { data: { title?: string } }) {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const [face, setFace] = useState<(typeof FACES)[number]>('oval');
  return (
    <section ref={ref} className="n-section container">
      <h2 className="n-reveal">{data.title || t('nova.face.title', 'Which frame suits your face?')}</h2>
      <div className="n-faces n-reveal" role="tablist" aria-label={t('nova.face.title', 'Which frame suits your face?')}>
        {FACES.map((f) => (
          <button key={f} role="tab" aria-selected={face === f} className={face === f ? 'is-on' : ''} onClick={() => setFace(f)}>
            <FaceIcon face={f} />
            <span>{t(`nova.face.${f}`, f)}</span>
          </button>
        ))}
      </div>
      <div className="n-face-result n-reveal" role="tabpanel" key={face}>
        <p>{t(`nova.face.tip_${face}`, 'Try these shapes:')}</p>
        <div>
          {SHAPE_FOR_FACE[face].map((s) => (
            <Link key={s} to={`/frame-finder?face=${face}`} className="n-shape n-shape--small">
              <FrameShape shape={s} />
              <span>{t(`nova.shape.${s}`, s)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});
