import { AUTHORS, Family } from "./data";
import { useLanguage } from "./i18n";

/** "Built by" line; the names take on the family in focus, like the wordmark. */
export default function Credit({ family, className = "" }: { family: Family; className?: string }) {
  const { t } = useLanguage();
  return (
    <p className={"credit " + className}>
      {t.builtBy}{" "}
      {AUTHORS.map(([name, href], i) => (
        <span key={name}>
          {i > 0 && ` ${t.and} `}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: `"${family.name}"`, "--accent": `var(--accent-${family.key})` } as React.CSSProperties}
          >
            {name}
          </a>
        </span>
      ))}
    </p>
  );
}
