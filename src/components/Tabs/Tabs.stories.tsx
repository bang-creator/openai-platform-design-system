import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { Tabs } from './Tabs';

export default {
  title: 'Default / Shared / Tabs',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Underline Tabs (Platform Standard)">
    <Tabs
      ariaLabel="Storage sections"
      defaultValue="files"
      items={[
        {
          value: 'files',
          label: 'Files',
          content: <p className="ds-text">Files content: Manage datasets, documents, and upload artifacts for fine-tuning and retrieval.</p>,
        },
        {
          value: 'vectors',
          label: 'Vector stores',
          content: <p className="ds-text">Vector stores content: Semantic search indices configured for assistants and file search tools.</p>,
        },
        {
          value: 'skills',
          label: 'Skills',
          content: <p className="ds-text">Skills content: Custom agent tool integrations and function definitions.</p>,
        },
        {
          value: 'archives',
          label: 'Archives (Disabled)',
          disabled: true,
          content: <p className="ds-text">Archives content: Historical records.</p>,
        },
      ]}
    />
  </StoryStage>
);

export const WithIcons = () => (
  <StoryStage title="Tabs with Icons">
    <Tabs
      ariaLabel="Resources"
      defaultValue="files"
      items={[
        { value: 'files', label: 'Files', icon: 'description', content: <p className="ds-text">Files tab active.</p> },
        { value: 'vectors', label: 'Vector stores', icon: 'inventory', content: <p className="ds-text">Vector stores tab active.</p> },
        { value: 'skills', label: 'Skills', icon: 'bolt', iconFilled: true, content: <p className="ds-text">Skills tab active.</p> },
      ]}
    />
  </StoryStage>
);

export const WithBadges = () => (
  <StoryStage title="Tabs with Count Badges">
    <Tabs
      ariaLabel="Usage metrics"
      defaultValue="requests"
      items={[
        {
          value: 'requests',
          label: 'Requests',
          badge: '1.2M',
          content: <p className="ds-text">Request volume: 1,248,390 API calls across all models in the selected billing period.</p>,
        },
        {
          value: 'tokens',
          label: 'Tokens',
          badge: '84.5M',
          content: <p className="ds-text">Token usage: 84,520,110 tokens (Prompt: 62.1M, Completion: 22.4M).</p>,
        },
        {
          value: 'errors',
          label: 'Errors',
          badge: '0',
          content: <p className="ds-text">Error rate: 0.00% system availability.</p>,
        },
      ]}
    />
  </StoryStage>
);

export const Block = () => (
  <StoryStage title="Full Width (Block)">
    <Tabs
      block
      ariaLabel="Editor views"
      defaultValue="code"
      items={[
        { value: 'code', label: 'Code', content: <p className="ds-text">Source code editor pane.</p> },
        { value: 'preview', label: 'Preview', content: <p className="ds-text">Live output preview pane.</p> },
        { value: 'console', label: 'Console', content: <p className="ds-text">Execution console and diagnostics.</p> },
      ]}
    />
  </StoryStage>
);

export const UsageOverview = () => (
  <StoryStage title="Multi-Tab Bar (Platform Usage)">
    <Tabs
      ariaLabel="Usage categories"
      defaultValue="capabilities"
      items={[
        {
          value: 'capabilities',
          label: 'API capabilities',
          content: <p className="ds-text">API capabilities usage breakdown: Chat completions, Embeddings, Audio, Images.</p>,
        },
        {
          value: 'spend',
          label: 'Spend categories',
          content: <p className="ds-text">Spend categories: Daily billing, commitment tracking, credit balance.</p>,
        },
        {
          value: 'ratelimits',
          label: 'Rate limits',
          content: <p className="ds-text">Rate limits: TPM (Tokens per minute), RPM (Requests per minute) allocations.</p>,
        },
      ]}
    />
  </StoryStage>
);
