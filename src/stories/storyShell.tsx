import type React from 'react';
import { useStoryLocale } from './storyI18n';
import './story-shell.css';

export function StoryShell({
  title,
  subtitle,
  badge,
  children,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  children: React.ReactNode;
}) {
  const { locale, setLocale } = useStoryLocale();

  return (
    <div className="msp-story-page">
      <div className="msp-story-shell">
        <header className="msp-story-hero">
          <div className="msp-story-hero-row">
            <div className="msp-story-hero-copy">
              {badge ? <span className="msp-story-badge">{badge}</span> : null}
              <h1 className="msp-story-title">{title}</h1>
              <p className="msp-story-subtitle">{subtitle}</p>
            </div>
            <div className="msp-story-hero-actions">
              <div className="msp-lang-switch" role="group" aria-label="Language">
                <button
                  type="button"
                  className={locale === 'en' ? 'is-active' : undefined}
                  onClick={() => setLocale('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={locale === 'zh-CN' ? 'is-active' : undefined}
                  onClick={() => setLocale('zh-CN')}
                >
                  中文
                </button>
              </div>
              <a
                className="msp-story-repo-link"
                href="https://github.com/ZetaMat-AI/matsci-search-periodic-kit"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </header>
        <div className="msp-story-surface">{children}</div>
      </div>
    </div>
  );
}
