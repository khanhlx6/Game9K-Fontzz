import { useEffect, useRef, useState } from "react";
import { ALL_ZIP, COUNT, Family, agentPromptAll, fallback } from "./data";
import { Theme } from "./App";
import AgentButton from "./AgentButton";
import BuiltBy from "./BuiltBy";
import Credit from "./Credit";
import { format, useLanguage } from "./i18n";

function Info({ family }: { family: Family }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "?" || t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA") return;
      e.preventDefault();
      setOpen((o) => !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div className="info" ref={ref}>
      <button
        className={"dock-btn" + (open ? " on" : "")}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t.about}
        title={`${t.about} (?)`}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10 9v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="10" cy="6.4" r="1" fill="currentColor" />
        </svg>
      </button>
      {open && (
        <div className="info-pop" role="dialog" aria-label={t.aboutTitle}>
          <p className="info-lead">{t.aboutTagline}</p>
          <p className="info-note">{t.fontCoverage}</p>
          <dl className="info-keys">
            {t.shortcuts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Credit family={family} className="info-credit" />
        </div>
      )}
    </div>
  );
}

interface Props {
  family: Family;
  home: boolean;
  theme: Theme;
  onTheme: () => void;
  onHome: () => void;
  preview: string;
  onPreview: (t: string) => void;
  notify: (msg: string) => void;
}

export default function Header({ family, home, theme, onTheme, onHome, preview, onPreview, notify }: Props) {
  const { language, setLanguage, t } = useLanguage();
  const previewPlaceholder = home ? format(t.previewAll, { count: COUNT }) : t.preview;
  const wordmarkStyle = { fontFamily: `"${family.name}", ${fallback(family)}` };

  return (
    <header className="header">
      <button className="wordmark" onClick={onHome} aria-label={t.backToFamilies}>
        <span key={family.key} className="wordmark-type" style={wordmarkStyle}>
          <span className="wordmark-prefix">Game9K</span>
          <span className="wordmark-text">Fontzz</span>
        </span>
        <span className="wordmark-dot" style={{ background: "var(--accent-" + family.key + ")" }} />
      </button>
      {/* site controls live with the brand; the right side is only for acting on fonts */}
      <div className="dock" role="group" aria-label={t.site}>
        <Info family={family} />
        <button
          className="dock-btn theme-btn"
          onClick={onTheme}
          aria-label={theme === "dark" ? t.switchToLight : t.switchToDark}
          title={theme === "dark" ? t.lightTheme : t.darkTheme}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className={theme === "dark" ? "is-dark" : ""}>
            <circle cx="10" cy="10" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 3.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
          </svg>
        </button>
        <div className="language-switch" role="group" aria-label={t.language}>
          <button
            className={"language-option" + (language === "en" ? " on" : "")}
            onClick={() => setLanguage("en")}
            aria-label={t.english}
            aria-pressed={language === "en"}
            title={t.english}
          >
            EN
          </button>
          <button
            className={"language-option" + (language === "vi" ? " on" : "")}
            onClick={() => setLanguage("vi")}
            aria-label={t.vietnamese}
            aria-pressed={language === "vi"}
            title={t.vietnamese}
          >
            VI
          </button>
        </div>
      </div>
      <div className="header-actions">
        <label className="tester">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M3 3.5h10M8 3.5v9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            value={preview}
            onChange={(e) => onPreview(e.target.value)}
            placeholder={previewPlaceholder}
            maxLength={48}
            spellCheck={false}
            aria-label={t.previewOwn}
          />
          {preview && (
            <button className="tester-clear" onClick={() => onPreview("")} aria-label={t.clearPreview} title={t.clearPreview}>
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path d="M4 4l8 8m0-8l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </label>
        {home && (
          <div className="get">
            <AgentButton className="get-agent" prompt={agentPromptAll} what={t.agentFit} notify={notify} />
            <a
              className="get-dl"
              href={`/downloads/${ALL_ZIP}`}
              download
              aria-label={format(t.downloadAll, { count: COUNT })}
              title={format(t.downloadAllTitle, { count: COUNT })}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M8 2.5v7.5M4.75 7 8 10.25 11.25 7M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        )}
        <BuiltBy className="header-builder" />
      </div>
    </header>
  );
}
