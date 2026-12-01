import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { ContentSwitcher } from './ContentSwitcher';

export default {
  title: 'Default / Shared / Content switcher',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Medium (Default 32px)">
    <ContentSwitcher
      ariaLabel="Code language"
      defaultValue="curl"
      options={[
        { value: 'curl', label: 'cURL' },
        { value: 'python', label: 'Python' },
        { value: 'javascript', label: 'JavaScript' },
        { value: 'rust', label: 'Rust (Disabled)', disabled: true },
      ]}
    />
  </StoryStage>
);

export const Small = () => (
  <StoryStage title="Small (28px - Platform Daybreak)">
    <ContentSwitcher
      size="sm"
      ariaLabel="View mode"
      defaultValue="files"
      options={[
        { value: 'files', label: 'Files' },
        { value: 'vector-stores', label: 'Vector stores' },
        { value: 'skills', label: 'Skills' },
      ]}
    />
  </StoryStage>
);

export const Pill = () => (
  <StoryStage title="Pill Shape">
    <ContentSwitcher
      pill
      ariaLabel="Time range"
      defaultValue="24h"
      options={[
        { value: '24h', label: '24h' },
        { value: '7d', label: '7 days' },
        { value: '30d', label: '30 days' },
        { value: 'custom', label: 'Custom', disabled: true },
      ]}
    />
  </StoryStage>
);

export const Block = () => (
  <StoryStage title="Full Width (Block)">
    <ContentSwitcher
      block
      ariaLabel="Editor tab"
      defaultValue="editor"
      options={[
        { value: 'editor', label: 'Editor' },
        { value: 'preview', label: 'Preview' },
        { value: 'history', label: 'History' },
      ]}
    />
  </StoryStage>
);

export const WithIcons = () => (
  <StoryStage title="With Icons">
    <ContentSwitcher
      ariaLabel="Layout view"
      defaultValue="grid"
      options={[
        { value: 'grid', label: 'Grid', icon: 'inventory' },
        { value: 'list', label: 'List', icon: 'description' },
        { value: 'table', label: 'Table', icon: 'code' },
      ]}
    />
  </StoryStage>
);

export const Ghost = () => (
  <StoryStage title="Ghost Variant">
    <ContentSwitcher
      variant="ghost"
      ariaLabel="Filter mode"
      defaultValue="all"
      options={[
        { value: 'all', label: 'All' },
        { value: 'active', label: 'Active' },
        { value: 'archived', label: 'Archived' },
      ]}
    />
  </StoryStage>
);
