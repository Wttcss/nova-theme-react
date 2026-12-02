import { useEffect, useMemo, useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { product as productApi } from '@salla.sa/twilight-theme-engine/api/product';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { ProductCard } from '../components/product/ProductCard';
import { FACES, FaceIcon } from '../components/nova/NovaFace';
import { FrameShape, SHAPE_FOR_FACE } from '../components/nova/shapes';
import { compareSize, loadSavedSize, parseFrameSize, saveSize, type FrameSize } from '../components/nova/fit';
import { useReveal } from '../components/nova/useReveal';

type Face = (typeof FACES)[number];

/** Score: how many of the three size numbers sit inside the "great" or "close" band. Higher is better. */
function score(mine: FrameSize | null, p: Product): number {
  const frame = parseFrameSize(p.subtitle) ?? parseFrameSize(p.name);
  if (!frame || !mine) return 0;
  return compareSize(mine, frame).reduce((n, r) => n + (r.level === 'great' ? 2 : r.level === 'close' ? 1 : 0), 0);
}

function FrameFinder() {
  const { t } = useTranslation();
  const ref = useReveal<HTMLDivElement>();
  const [face, setFace] = useState<Face | null>(null);
  const [mine, setMine] = useState<FrameSize | null>(null);
  const [draft, setDraft] = useState({ lens: '', bridge: '', temple: '' });

  useEffect(() => {
    const s = loadSavedSize();
    if (s) {
      setMine(s);
      setDraft({ lens: String(s.lens), bridge: String(s.bridge), temple: String(s.temple) });
    }
    const f = new URLSearchParams(window.location.search).get('face');
    if (f && (FACES as readonly string[]).includes(f)) setFace(f as Face);
  }, []);

  const { data } = useQuery({ ...productApi.queries.list({ source: 'latest' }), enabled: face !== null });
  const items: Product[] = useMemo(() => {
    const list = ((data as { items?: Product[] } | undefined)?.items ?? []).slice();
    return list.sort((a, b) => score(mine, b) - score(mine, a)).slice(0, 8);
  }, [data, mine]);

  const n = { lens: Number(draft.lens), bridge: Number(draft.bridge), temple: Number(draft.temple) };
  const ok = n.lens >= 38 && n.lens <= 70 && n.bridge >= 10 && n.bridge <= 30 && n.temple >= 115 && n.temple <= 160;

  return (
    <div ref={ref} className="container n-finder">
      <header className="n-reveal">
        <h1>{t('nova.finder.title', 'Find my frame')}</h1>
        <p>{t('nova.finder.text', 'Two quick steps. Nothing leaves your device.')}</p>
      </header>

      <section className="n-reveal">
        <h2>1. {t('nova.finder.step1', 'Pick your face shape')}</h2>
        <div className="n-faces" role="radiogroup">
          {FACES.map((f) => (
            <button key={f} role="radio" aria-checked={face === f} className={face === f ? 'is-on' : ''} onClick={() => setFace(f)}>
              <FaceIcon face={f} />
              <span>{t(`nova.face.${f}`, f)}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="n-reveal">
        <h2>2. {t('nova.finder.step2', 'Add your glasses size (optional)')}</h2>
        <form
          className="n-size-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ok) return;
            saveSize(n);
            setMine(n);
          }}
        >
          {(['lens', 'bridge', 'temple'] as const).map((k) => (
            <label key={k}>
              <span>{t(`nova.size.${k}`, k)}</span>
              <input inputMode="numeric" value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
            </label>
          ))}
          <button className="n-btn n-btn--solid" disabled={!ok}>
            {t('nova.size.save', 'Save my size')}
          </button>
        </form>
      </section>

      {face && (
        <section className="n-finder__result">
          <h2>{t('nova.finder.shapes', 'Shapes that suit you')}</h2>
          <div className="n-finder__shapes">
            {SHAPE_FOR_FACE[face].map((s) => (
              <div key={s} className="n-shape n-shape--small">
                <FrameShape shape={s} />
                <span>{t(`nova.shape.${s}`, s)}</span>
              </div>
            ))}
          </div>
          <h2>{mine ? t('nova.finder.ranked', 'Closest to your size first') : t('nova.finder.latest', 'Latest frames')}</h2>
          <div className="n-finder__grid">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export const Route = createFileRoute('/{-$locale}/frame-finder')({
  head: () => ({ meta: [{ title: 'Frame finder' }] }),
  component: FrameFinder,
});
