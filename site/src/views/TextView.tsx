import { Family, fallback } from "../data";
import { format, localizedFamily, useLanguage } from "../i18n";

interface Props {
  family: Family;
  weight: number;
}

const SIZES = [40, 28, 20, 16, 14, 12];

export default function TextView({ family, weight }: Props) {
  const { language, t } = useLanguage();
  const copy = localizedFamily(family, language);
  const ff = { fontFamily: `"${family.name}", ${fallback(family)}` };
  return (
    <div className="textview" style={ff}>
      <article className="tv-article">
        <h2 className="tv-headline" style={{ fontWeight: weight }}>
          {copy.headline}
        </h2>
        <p className="tv-lead">{copy.blurb}</p>
        <p className="tv-body">{format(t.textBody, { name: family.name })}</p>
        <p className="tv-caption" style={{ fontWeight: Math.min(900, Math.max(400, weight)) }}>
          {format(t.textCaption, { name: family.name, weight })}
        </p>
      </article>
      <div className="tv-waterfall" aria-label={t.sizeWaterfall}>
        {SIZES.map((s) => (
          <div key={s} className="tv-row">
            <span className="tv-size">{s}</span>
            <span className="tv-line" style={{ fontSize: s, fontWeight: weight }}>
              {t.textWaterfall}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
