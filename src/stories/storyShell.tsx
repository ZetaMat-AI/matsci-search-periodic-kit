import React from 'react';
import './story-shell.css';

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) {
    return text;
  }

  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={index} className="msp-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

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
  return (
    <div className="msp-story-page">
      <div className="msp-story-shell">
        <header className="msp-story-hero">
          {badge ? <div className="msp-story-eyebrow">{badge}</div> : null}
          <h1 className="msp-story-title">{title}</h1>
          <p className="msp-story-description">{renderInlineCode(subtitle)}</p>
        </header>
        <main className="msp-story-content">{children}</main>
      </div>
    </div>
  );
}
