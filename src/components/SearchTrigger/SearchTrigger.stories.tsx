import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { SearchTrigger } from './SearchTrigger';

export default {
  title: 'Default / Shared / Search Trigger',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Sidebar Search Trigger (36px, with ⌘K)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchTrigger />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchTrigger disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
