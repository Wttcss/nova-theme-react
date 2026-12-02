import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { FRAME_SHAPES, FrameShape } from './shapes';
import { useReveal } from './useReveal';

interface Cat {
  id: number | string;
  name: string;
  url: string;
}

/** Shop by frame shape: the merchant picks categories, the tiles pair each with a silhouette in order. */
export const NovaShapes = memo(function NovaShapes({ data }: { data: { title?: string; categories?: Cat[] } }) {
  const { t } = useTranslation();
  const ref = useReveal<HTMLElement>();
  const cats = data.categories ?? [];
  if (!cats.length) return null;
  return (
    <section ref={ref} className="n-section container">
      <h2 className="n-reveal">{data.title || t('nova.shapes.title', 'Shop by frame shape')}</h2>
      <ul className="n-shapes">
        {cats.map((c, i) => (
          <li key={c.id} className="n-reveal">
            <Link to={c.url} className="n-shape">
              <FrameShape shape={FRAME_SHAPES[i % FRAME_SHAPES.length]} />
              <span>{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
});
