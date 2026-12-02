import { memo, useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useReveal } from './useReveal';

interface LensData {
  title?: string;
  before_image?: string;
  after_image?: string;
  before_label?: string;
  after_label?: string;
}

/** Two pictures, one draggable split. The range input underneath keeps it keyboard and screen-reader friendly. */
export const NovaLens = memo(function NovaLens({ data }: { data: LensData }) {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const [pos, setPos] = useState(50);
  if (!data.before_image || !data.after_image) return null;
  return (
    <section ref={ref} className="n-section container">
      <h2 className="n-reveal">{data.title || t('nova.lens.title', 'See the difference')}</h2>
      <div className="n-lens n-reveal" style={{ ['--n-split' as string]: `${pos}%` }}>
        <img src={data.before_image} alt={data.before_label || ''} loading="lazy" />
        <img className="n-lens__after" src={data.after_image} alt={data.after_label || ''} loading="lazy" />
        <span className="n-lens__tag n-lens__tag--a">{data.before_label || t('nova.lens.before', 'Before')}</span>
        <span className="n-lens__tag n-lens__tag--b">{data.after_label || t('nova.lens.after', 'After')}</span>
        <span className="n-lens__handle" aria-hidden="true"><b>↔</b></span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={t('nova.lens.slider', 'Compare the two pictures')} />
      </div>
    </section>
  );
});
