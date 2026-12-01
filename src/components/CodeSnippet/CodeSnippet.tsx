import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface CodeSnippetProps {
  variant?: 'singleline' | 'inline' | 'multiline';
  code?: string;
  copyText?: string;
  language?: string;
  prompt?: string;
  lineCount?: number;
  copyAriaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export function CodeSnippet({
  variant = 'singleline',
  code,
  copyText,
  language,
  prompt,
  lineCount,
  copyAriaLabel = 'Copy snippet',
  className,
  children,
}: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number>(0);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  if (variant === 'inline') {
    return <code className={cn('ds-code-snippet--inline', className)}>{children ?? code}</code>;
  }

  const handleCopy = async () => {
    const text = copyText ?? code ?? preRef.current?.textContent ?? '';
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard API unavailable in restricted headless contexts
    }
    setCopied(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  if (variant === 'multiline') {
    const lines = lineCount ?? Math.max(1, (code ? code.split('\n').length : 1));
    return (
      <div className={cn('ds-code-snippet ds-code-snippet--multiline', className)} data-slot="code-snippet">
        <div className="ds-code-snippet__header">
          <span className="ds-code-snippet__lang">{language ?? 'text'}</span>
          <button
            type="button"
            className="ds-button ds-button--ghost ds-button--sm ds-code-snippet__copy-btn"
            data-copied={copied ? 'true' : 'false'}
            onClick={handleCopy}
          >
            <Icon name="copy" size={14} className="ds-icon ds-code-snippet__copy-icon" />
            <Icon name="check" size={14} className="ds-icon ds-code-snippet__check-icon" />
            <span className="ds-code-snippet__copy-label">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <div className="ds-code-snippet__content">
          <div className="ds-code-snippet__lines" aria-hidden="true">
            {Array.from({ length: lines }, (_, i) => (
              <span key={i + 1}>{i + 1}</span>
            ))}
          </div>
          <pre ref={preRef} className="ds-code-snippet__pre">
            <code>{children ?? code}</code>
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('ds-code-snippet ds-code-snippet--singleline', className)} data-slot="code-snippet">
      <div className="ds-code-snippet__body">
        {prompt ? (
          <span className="ds-code-snippet__prompt" aria-hidden="true">
            {prompt}
          </span>
        ) : null}
        <code className="ds-code-snippet__code">{children ?? code}</code>
      </div>
      <button
        type="button"
        className="ds-button ds-button--ghost ds-button--icon ds-button--sm ds-code-snippet__copy-btn"
        aria-label={copyAriaLabel}
        data-copied={copied ? 'true' : 'false'}
        onClick={handleCopy}
      >
        <Icon name="copy" size={14} className="ds-icon ds-code-snippet__copy-icon" />
        <Icon name="check" size={14} className="ds-icon ds-code-snippet__check-icon" />
      </button>
    </div>
  );
}
