import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { Badge } from '../Badge/Badge';
import { StructuredList } from './StructuredList';

export default {
  title: 'Default / Shared / Structured List',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Model Specs Metadata">
    <StructuredList
      rows={[
        { key: 'Model identifier', value: <code>gpt-4o-2024-08-06</code> },
        { key: 'Context window', value: '128,000 tokens' },
        { key: 'Max output tokens', value: '16,384 tokens' },
        { key: 'Training cutoff', value: 'October 2023' },
      ]}
    />
  </StoryStage>
);

export const KeyDetails = () => (
  <StoryStage title="API Key Security Metadata">
    <StructuredList
      rows={[
        { key: 'Key ID', value: <code>key_9xK2048XmzL</code> },
        { key: 'Created by', value: 'Ada Lovelace (ada@example.com)' },
        { key: 'Permissions', value: <Badge>All endpoints (Read/Write)</Badge> },
        { key: 'Last used', value: '2 minutes ago' },
      ]}
    />
  </StoryStage>
);
