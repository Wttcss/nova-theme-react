import { memo, useEffect, useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { loadSavedSize, saveSize, type FrameSize } from './fit';
import { useReveal } from './useReveal';

export function SizeDiagram({ size }: { size?: Partial<FrameSize> }) {
  return (
    <svg viewBox="0 0 320 170" className="n-size-diagram" fill="none" stroke="currentColor" strokeWidth="2.5" role="img" aria-label="Frame size diagram">
      <rect x="20" y="40" width="110" height="70" rx="22" />
      <rect x="190" y="40" width="110" height="70" rx="22" />
      <path d="M130 62c18-14 42-14 60 0" />
      <path d="M20 128v10M130 128v10M20 133h110" />
      <path d="M130 22h60M130 17v10M190 17v10" />
      <path d="M20 156h280M20 150v12M300 150v12" />
      <g fill="currentColor" stroke="none" fontSize="13" textAnchor="middle">
        <text x="75" y="152">A {size?.lens ?? ''}</text>
        <text x="160" y="14">B {size?.bridge ?? ''}</text>
        <text x="160" y="170">C {size?.temple ?? ''}</text>
      </g>
    </svg>
  );
}

/** Saves the visitor's own glasses size in this browser; product pages and the finder read it. */
export const NovaSizeGuide = memo(function NovaSizeGuide({ data }: { data: { title?: string; text?: string } }) {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const [v, setV] = useState({ lens: '', bridge: '', temple: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const s = loadSavedSize();
    if (s) setV({ lens: String(s.lens), bridge: String(s.bridge), temple: String(s.temple) });
  }, []);

  const num = { lens: Number(v.lens), bridge: Number(v.bridge), temple: Number(v.temple) };
  const ok = num.lens >= 38 && num.lens <= 70 && num.bridge >= 10 && num.bridge <= 30 && num.temple >= 115 && num.temple <= 160;

  return (
    <section ref={ref} className="n-section container n-size">
      <div className="n-reveal">
        <SizeDiagram size={ok ? num : undefined} />
      </div>
      <div className="n-reveal">
        <h2>{data.title || t('nova.size.title', 'Know your glasses size')}</h2>
        <p>{data.text || t('nova.size.text', 'Look inside the temple of a pair that fits you. The three numbers are lens width, bridge and temple length in millimetres.')}</p>
        <form
          className="n-size-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ok) return;
            saveSize(num);
            setSaved(true);
          }}
        >
          {(['lens', 'bridge', 'temple'] as const).map((k) => (
            <label key={k}>
              <span>{t(`nova.size.${k}`, k)}</span>
              <input inputMode="numeric" value={v[k]} onChange={(e) => { setSaved(false); setV({ ...v, [k]: e.target.value.replace(/\D/g, '').slice(0, 3) }); }} />
            </label>
          ))}
          <button className="n-btn n-btn--solid" disabled={!ok}>
            {saved ? t('nova.size.saved', 'Saved on this device') : t('nova.size.save', 'Save my size')}
          </button>
        </form>
      </div>
    </section>
  );
});
