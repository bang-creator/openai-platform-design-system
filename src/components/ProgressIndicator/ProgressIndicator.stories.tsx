import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { ProgressIndicator } from './ProgressIndicator';

export default {
  title: 'Default / Shared / Progress Indicator',
  parameters: { layout: 'padded' },
};

const VERTICAL_STEPS = [
  { label: 'Select model', description: 'Choose base foundation model' },
  { label: 'Upload dataset', description: 'Upload JSONL training and validation data' },
  { label: 'Hyperparameters', description: 'Configure learning rate and batch size' },
  { label: 'Review & Submit', description: 'Verify configurations and start training' },
];

const HORIZONTAL_STEPS = [
  { label: 'Select model' },
  { label: 'Upload dataset' },
  { label: 'Hyperparameters' },
  { label: 'Review' },
];

export const Default = () => (
  <StoryStage title="Vertical Wizard Step Flow (Click Steps to Navigate)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <ProgressIndicator
            orientation="vertical"
            ariaLabel="Fine-tuning wizard progress"
            defaultActiveStep={1}
            steps={VERTICAL_STEPS}
          />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <ProgressIndicator
            orientation="vertical"
            ariaLabel="Disabled wizard progress"
            defaultActiveStep={1}
            disabled
            steps={VERTICAL_STEPS.slice(0, 3).map((s) => ({ label: s.label }))}
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Horizontal = () => (
  <StoryStage title="Horizontal Wizard Step Flow (Click Steps to Navigate)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <ProgressIndicator
            orientation="horizontal"
            ariaLabel="Horizontal wizard progress"
            defaultActiveStep={1}
            steps={HORIZONTAL_STEPS}
          />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <ProgressIndicator
            orientation="horizontal"
            ariaLabel="Disabled horizontal wizard progress"
            defaultActiveStep={1}
            disabled
            steps={HORIZONTAL_STEPS.slice(0, 3)}
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
