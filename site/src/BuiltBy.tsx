import { useLanguage } from "./i18n";

const BUILDER_URL = "https://khanhxl.vercel.app/";
const BUILDER_NAME = "Lê Xuân Khánh";

export default function BuiltBy({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a className={"site-builder " + className} href={BUILDER_URL} target="_blank" rel="noopener noreferrer">
      {t.builtBy} <span>{BUILDER_NAME}</span>
    </a>
  );
}
