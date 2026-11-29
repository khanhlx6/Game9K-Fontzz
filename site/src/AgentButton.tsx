import { useEffect, useRef, useState } from "react";
import { format, useLanguage } from "./i18n";

interface Props {
  prompt: () => string;
  /** what the agent will install, for the tooltip and the confirmation */
  what: string;
  className: string;
  notify: (msg: string) => void;
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // older browsers and some embedded views block the async API
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy blocked");
  }
}

/** Copies a prompt that tells a coding agent where to fetch the font and how to install it.
 * Nothing is downloaded here: the agent pulls the file itself. */
export default function AgentButton({ prompt, what, className, notify }: Props) {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await writeClipboard(prompt());
      setDone(true);
      notify(t.promptCopiedToast);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(false), 1800);
    } catch {
      notify(t.copyFailedToast);
    }
  };

  return (
    <button
      className={className + (done ? " is-done" : "")}
      onClick={copy}
      aria-label={done ? t.promptCopied : t.giveToAgent}
      title={format(t.copyPromptTitle, { what })}
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        {done ? (
          <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M8 1.75c.4 3.1 1.9 4.85 5.25 6.25C9.9 9.4 8.4 11.15 8 14.25 7.6 11.15 6.1 9.4 2.75 8 6.1 6.6 7.6 4.85 8 1.75Z" fill="currentColor" />
        )}
      </svg>
      <span className="swap">
        <span aria-hidden={done}>{t.giveToAgent}</span>
        <span aria-hidden={!done}>{t.promptCopied}</span>
      </span>
    </button>
  );
}
