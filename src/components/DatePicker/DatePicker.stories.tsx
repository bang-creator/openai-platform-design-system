import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { DatePicker } from './DatePicker';

export default {
  title: 'Default / Shared / Date Picker',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Date Range Picker (Dual Month Calendar)">
    <StorySections>
      <StorySection>
        <DatePicker mode="range" variant="default" defaultOpen />
      </StorySection>
      <StorySection>
        <DatePicker mode="range" variant="default" disabled />
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Navigation = () => (
  <StoryStage title="Navigation Date Range Picker (platform.openai.com/analytics/overview)">
    <StorySections>
      <StorySection>
        <DatePicker
          mode="range"
          variant="navigation"
          defaultRange={{ from: new Date(2026, 10, 1), to: new Date(2026, 10, 7) }}
        />
      </StorySection>
      <StorySection>
        <DatePicker
          mode="range"
          variant="navigation"
          disabled
          defaultRange={{ from: new Date(2026, 10, 1), to: new Date(2026, 10, 7) }}
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const SingleMonth = () => (
  <StoryStage title="Single Month Compact Picker">
    <StorySections>
      <StorySection>
        <DatePicker mode="single" variant="single-month" defaultOpen />
      </StorySection>
      <StorySection>
        <DatePicker mode="single" variant="single-month" disabled />
      </StorySection>
    </StorySections>
  </StoryStage>
);
