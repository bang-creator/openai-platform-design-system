import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { SearchInput } from './SearchInput';

export default {
  title: 'Default / Shared / Search Input',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Workspace Search Input (32px Compact, outline)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchInput placeholder="Search files by name..." aria-label="Search" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchInput placeholder="Search files by name..." aria-label="Search disabled" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithClearButton = () => (
  <StoryStage title="With Clear Button (type to reveal ×)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchInput clearable placeholder="Search..." aria-label="Search" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchInput clearable defaultValue="Search query..." placeholder="Search..." aria-label="Search disabled" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Pill = () => (
  <StoryStage title="API Keys Global Search (32px Pill Capsule)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchInput pill placeholder="Search..." aria-label="Search API keys" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchInput pill placeholder="Search..." aria-label="Search API keys disabled" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const PillWithClear = () => (
  <StoryStage title="API Keys Global Search With Clear Button (type to reveal ×)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchInput pill clearable placeholder="Search..." aria-label="Search API keys" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchInput pill clearable defaultValue="Key prefix..." placeholder="Search..." aria-label="Search API keys disabled" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Block = () => (
  <StoryStage title="Full Width (Block)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <SearchInput block placeholder="Search files by name..." aria-label="Search" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <SearchInput block placeholder="Search files by name..." aria-label="Search disabled" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
