import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { ProgressBar } from './ProgressBar';

export default {
  title: 'Default / Shared / Progress Bar',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Standard Progress Bar (65%) & Semantic Tones">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <div className="ds-row">
            <span className="ds-label">Uploading training shards</span>
            <span className="ds-muted">65%</span>
          </div>
          <ProgressBar value={65} />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <div className="ds-row">
            <span className="ds-label">Compact Accent (4px)</span>
            <span className="ds-muted">50%</span>
          </div>
          <ProgressBar value={50} size="sm" tone="accent" />
          <div className="ds-row">
            <span className="ds-label">Success / Warning / Danger</span>
            <span className="ds-muted">85% / 45% / 25%</span>
          </div>
          <ProgressBar value={85} tone="success" />
          <ProgressBar value={45} tone="warning" />
          <ProgressBar value={25} tone="danger" />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Indeterminate = () => (
  <StoryStage title="Indeterminate Activity Progress">
    <div className="ds-stack">
      <div className="ds-row">
        <span className="ds-label">Validating JSONL token counts</span>
        <span className="ds-muted">Calculating...</span>
      </div>
      <ProgressBar indeterminate aria-label="Validating tokens" />
    </div>
  </StoryStage>
);

export const Complete = () => (
  <StoryStage title="Completed Progress (100%)">
    <div className="ds-stack">
      <div className="ds-row">
        <span className="ds-label">Epoch 3 / 3</span>
        <span className="ds-muted">100%</span>
      </div>
      <ProgressBar value={100} />
    </div>
  </StoryStage>
);
