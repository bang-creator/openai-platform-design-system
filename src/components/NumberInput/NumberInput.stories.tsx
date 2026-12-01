import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { InputGroup } from '../TextInput/TextInput';
import { NumberStepper } from './NumberInput';

export default {
  title: 'Default / Shared / Number Input',
  parameters: { layout: 'padded' },
};

export const Stepper = () => (
  <StoryStage title="Interactive Stepper Control (−/+)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <NumberStepper label="Concurrent workers" defaultValue={4} min={1} max={32} step={1} ariaLabel="Concurrent workers" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <NumberStepper label="Concurrent workers" defaultValue={4} min={1} max={32} step={1} disabled ariaLabel="Concurrent workers" />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithUnit = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <InputGroup
            label="Confidence threshold"
            defaultValue="80"
            placeholder="0"
            inputMode="numeric"
            unit="%"
            aria-label="Confidence threshold"
          />
          <InputGroup
            label="Request timeout"
            defaultValue="30,000"
            placeholder="0"
            inputMode="numeric"
            unit="ms"
            aria-label="Request timeout"
          />
          <InputGroup
            label="Disabled"
            defaultValue="100"
            disabled
            unit="%"
            aria-label="Fixed quota allocation"
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
