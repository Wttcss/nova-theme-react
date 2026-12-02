import { memo, useEffect, useRef } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { FrameShape } from './shapes';
import { motionAllowed } from './useReveal';

interface HeroData {
  eyebrow?: string;
  title?: string;
  text?: string;
  cta_label?: string;
  cta_url?: string;
  image?: string;
}

/** Full-width opening block. The frames follow the pointer a little; touch screens and reduced motion get a still page. */
export const NovaHero = memo(function NovaHero({ data }: { data: HeroData }) {
  const { t } = useTranslation();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--n-x', String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
        el.style.setProperty('--n-y', String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
      });
    };
    el.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <section ref={ref} className="n-hero">
      <div className="n-hero__stage" aria-hidden="true">
        <FrameShape shape="round" className="n-hero__frame n-hero__frame--a" />
        <FrameShape shape="cat-eye" className="n-hero__frame n-hero__frame--b" />
        <FrameShape shape="aviator" className="n-hero__frame n-hero__frame--c" />
        {data.image && <img className="n-hero__photo" src={data.image} alt="" loading="eager" />}
      </div>
      <div className="n-hero__copy container">
        <p className="n-hero__eyebrow">{data.eyebrow || t('nova.hero.eyebrow', 'Eyewear, sized for you')}</p>
        <h1 className="n-hero__title">{data.title || t('nova.hero.title', 'Find the frame that fits your face')}</h1>
        <p className="n-hero__text">
          {data.text || t('nova.hero.text', 'Shop by frame shape, check the size against your own glasses, and compare before you buy.')}
        </p>
        <div className="n-hero__actions">
          <Link to={data.cta_url || '/frame-finder'} className="n-btn n-btn--solid">
            {data.cta_label || t('nova.hero.cta', 'Find my frame')}
          </Link>
          <Link to="/products" className="n-btn">
            {t('nova.hero.all', 'Shop all frames')}
          </Link>
        </div>
      </div>
    </section>
  );
});
