import React from 'react';
import { cn } from '../primitives/cn';

export function StoryStage({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ds-story">
      <section className="ds-story-stage">
        {title ? <header>{title}</header> : null}
        {children}
      </section>
    </div>
  );
}

export function StorySections({ children }: { children: React.ReactNode }) {
  return <div className="ds-story-sections">{children}</div>;
}

export function StorySection({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="ds-story-section">
      {title ? <header className="ds-story-section__header">{title}</header> : null}
      {children}
    </section>
  );
}

export function StoryGrid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn('ds-story-grid', className)}>{children}</div>;
}

export function StoryHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="ds-page__header">
      <div>
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
    </header>
  );
}
