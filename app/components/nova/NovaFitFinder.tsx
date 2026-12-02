import { useEffect, useState } from 'react';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { compareSize, loadSavedSize, parseFrameSize, type FrameSize } from './fit';
import { SizeDiagram } from './NovaSizeGuide';

/** Product-page widget: this frame's size against the size the visitor saved. Hidden when the product lists no size. */
export function NovaFitFinder({ product }: { product: Product }) {
  const { t } = useTranslation();
  const [mine, setMine] = useState<FrameSize | null>(null);
  useEffect(() => setMine(loadSavedSize()), []);
  const frame = parseFrameSize(product.subtitle) ?? parseFrameSize(product.name);
  if (!frame) return null;
  const rows = mine ? compareSize(mine, frame) : null;
  return (
    <section className="n-fit" aria-labelledby="n-fit-h">
      <h3 id="n-fit-h">{t('nova.fit.title', 'Does this size fit you?')}</h3>
      <SizeDiagram size={frame} />
      {rows ? (
        <table>
          <tbody>
            {rows.map((r) => (
              <tr key={r.part} className={`is-${r.level}`}>
                <th>{t(`nova.size.${r.part}`, r.part)}</th>
                <td>{r.frame} mm</td>
                <td>
                  {t(`nova.fit.${r.level}`, r.level)}
                  {r.diff !== 0 && <small dir="ltr"> ({r.diff > 0 ? '+' : ''}{r.diff})</small>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{t('nova.fit.none', 'Save your size on the Frame finder page to compare it with this frame.')}</p>
      )}
      <p className="n-fit__note">{t('nova.fit.note', 'A number comparison only. Frame shape matters too.')}</p>
    </section>
  );
}
