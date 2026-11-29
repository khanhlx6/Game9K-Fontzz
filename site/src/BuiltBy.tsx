import { BUILDER_NAME, BUILDER_URL } from "./data";
import { useLanguage } from "./i18n";

export default function BuiltBy({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a className={"site-builder " + className} href={BUILDER_URL} target="_blank" rel="noopener noreferrer">
      {t.builtBy} <span>{BUILDER_NAME}</span>
    </a>
  );
}
