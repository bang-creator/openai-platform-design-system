import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { ContainedList, type ContainedListRow } from './ContainedList';

export default {
  title: 'Default / Shared / Contained List',
  parameters: { layout: 'padded' },
};

const TIERS = [
  'Usage tier 1',
  'Usage tier 2',
  'Usage tier 3',
  'Usage tier 4',
  'Usage tier 5',
  'Build (your tier)',
];

const ROWS: ContainedListRow[] = [
  { model: 'gpt-5.5', tokenLimits: '4,000,000 TPM', requestLimits: ['10,000 RPM', '50,000 IPM'], batchQueueLimits: '200,000,000 TPD' },
  { model: 'gpt-5.5-pro', tokenLimits: '1,000,000 TPM', requestLimits: ['1,000 RPM', '50,000 IPM'], batchQueueLimits: '20,000,000 TPD' },
  { model: 'gpt-5.4-mini', tokenLimits: '10,000,000 TPM', requestLimits: ['10,000 RPM', '50,000 IPM'], batchQueueLimits: '1,000,000,000 TPD' },
  { model: 'tts-1', tokenLimits: '400,000 TPM', requestLimits: ['7,500 RPM'] },
  { model: 'tts-1-hd', tokenLimits: '700,000 TPM', requestLimits: ['7,500 RPM'] },
  { model: 'whisper-1', tokenLimits: '25,000,000 TPM', requestLimits: ['7,500 RPM'] },
  { model: 'omni-moderation-latest', tokenLimits: '250,000 TPM', requestLimits: ['2,000 RPM'], batchQueueLimits: '8,000,000 TPD' },
  { model: 'text-embedding-3-large', tokenLimits: '5,000,000 TPM', requestLimits: ['10,000 RPM'], batchQueueLimits: '500,000,000 TPD' },
  { model: 'text-embedding-3-small', tokenLimits: '5,000,000 TPM', requestLimits: ['10,000 RPM'], batchQueueLimits: '500,000,000 TPD' },
  { model: 'text-embedding-ada-002', tokenLimits: '5,000,000 TPM', requestLimits: ['10,000 RPM'], batchQueueLimits: '500,000,000 TPD' },
  {
    model: 'Default limits for all other models',
    isDescription: true,
    tokenLimits: '250,000 TPM',
    requestLimits: ['3,000 RPM', '10 IPM'],
  },
];

export const Default = () => (
  <StoryStage title="Models in use (Limits Contained List)">
    <ContainedList
      title="Models in use"
      tierOptions={TIERS}
      defaultTier="Build (your tier)"
      rows={ROWS}
    />
  </StoryStage>
);
