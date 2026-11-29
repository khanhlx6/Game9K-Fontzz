import { ALL_ZIP, COUNT } from "./data";
import { format, useLanguage } from "./i18n";
import BuiltBy from "./BuiltBy";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="footer-brand-group">
        <a className="footer-brand" href="/" aria-label={t.backToFamilies}>
          <span className="footer-brand-prefix">Game9K</span>
          <span>Fontzz</span>
          <span className="footer-brand-dot" aria-hidden="true">.</span>
        </a>
        <span className="footer-tagline">{t.footerTagline}</span>
      </div>
      <nav className="footer-links" aria-label={t.footerResources}>
        <a href="/mcp">MCP</a>
        <a href={`/downloads/${ALL_ZIP}`} download>
          {format(t.downloadAll, { count: COUNT })}
        </a>
      </nav>
      <BuiltBy className="footer-builder" />
    </footer>
  );
}
