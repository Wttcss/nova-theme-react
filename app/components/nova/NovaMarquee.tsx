import { memo } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

export const NovaMarquee = memo(function NovaMarquee({ data }: { data: { text?: string } }) {
  const { t } = useTranslation();
  const phrases = (data.text || t('nova.marquee.text', 'Shop by frame shape • Know your size • Compare frames'))
    .split(/[•|\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined}>
      {phrases.map((p, i) => (
        <span key={i}>
          {p}
          <i>◆</i>
        </span>
      ))}
    </div>
  );
  return (
    <section className="n-marquee" aria-label={phrases.join(', ')}>
      <div className="n-marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
});
