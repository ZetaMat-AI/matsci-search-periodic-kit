import type React from 'react';
import { useStoryLocale } from './storyI18n';
import './story-shell.css';

interface StorybookBuildInfo {
  packageVersion: string;
  latestTag: string;
  commitSha: string;
  commitsAhead: number;
  isDirty: boolean;
  isExactRelease: boolean;
  isAheadOfLatest: boolean;
  repoUrl: string;
}

declare const __STORYBOOK_BUILD_INFO__: StorybookBuildInfo | undefined;

const FALLBACK_BUILD_INFO: StorybookBuildInfo = {
  packageVersion: '0.1.0',
  latestTag: 'v0.1.0',
  commitSha: '',
  commitsAhead: 0,
  isDirty: false,
  isExactRelease: false,
  isAheadOfLatest: false,
  repoUrl: 'https://github.com/ZetaMat-AI/matsci-search-periodic-kit',
};

const BUILD_INFO: StorybookBuildInfo =
  typeof __STORYBOOK_BUILD_INFO__ !== 'undefined' ? __STORYBOOK_BUILD_INFO__ : FALLBACK_BUILD_INFO;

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
  const { t } = useStoryLocale();

  const versionHref = BUILD_INFO.isExactRelease
    ? `${BUILD_INFO.repoUrl}/releases/tag/${BUILD_INFO.latestTag}`
    : BUILD_INFO.commitSha
      ? `${BUILD_INFO.repoUrl}/commit/${BUILD_INFO.commitSha}`
      : BUILD_INFO.repoUrl;

  const versionLabel = BUILD_INFO.isExactRelease
    ? BUILD_INFO.latestTag
    : BUILD_INFO.isAheadOfLatest
      ? t({
          en:
            BUILD_INFO.commitsAhead > 0
              ? `Ahead of ${BUILD_INFO.latestTag} (+${BUILD_INFO.commitsAhead}${BUILD_INFO.commitSha ? ` · ${BUILD_INFO.commitSha}` : ''})`
              : `Ahead of ${BUILD_INFO.latestTag}${BUILD_INFO.isDirty ? ' (local)' : ''}`,
          'zh-CN':
            BUILD_INFO.commitsAhead > 0
              ? `领先 ${BUILD_INFO.latestTag} (+${BUILD_INFO.commitsAhead}${BUILD_INFO.commitSha ? ` · ${BUILD_INFO.commitSha}` : ''})`
              : `领先 ${BUILD_INFO.latestTag}${BUILD_INFO.isDirty ? '（本地修改）' : ''}`,
        })
      : `v${BUILD_INFO.packageVersion}`;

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
              <a
                className={
                  BUILD_INFO.isAheadOfLatest
                    ? 'msp-story-version-pill is-ahead'
                    : 'msp-story-version-pill'
                }
                href={versionHref}
                target="_blank"
                rel="noreferrer"
                title={t({
                  en: 'View current Storybook source revision on GitHub',
                  'zh-CN': '在 GitHub 上查看当前 Storybook 对应的代码版本',
                })}
              >
                {versionLabel}
              </a>
              <a
                className="msp-story-repo-link"
                href={BUILD_INFO.repoUrl}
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
