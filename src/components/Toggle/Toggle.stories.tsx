import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Toggle } from './Toggle';

export default {
  title: 'Default / Shared / Toggle',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Standalone Toggle Switch">
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Toggle defaultChecked={false} ariaLabel="Toggle switch off" />
          <Toggle defaultChecked={true} ariaLabel="Toggle switch on" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Toggle defaultChecked={false} disabled ariaLabel="Toggle switch off disabled" />
          <Toggle defaultChecked={true} disabled ariaLabel="Toggle switch on disabled" />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithContent = () => (
  <StoryStage title="Toggle with Title and Support Text">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <Toggle
            defaultChecked={true}
            ariaLabel="Disable all new API key creation"
            title="Disable all new API key creation"
            description="Prevents users from creating any new API keys."
          />
          <Toggle
            defaultChecked={false}
            ariaLabel="Require multi-factor authentication"
            title="Require multi-factor authentication"
            description="Enforce two-factor verification code for all project members."
          />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <Toggle
            defaultChecked={false}
            disabled
            ariaLabel="Disable all new API key creation disabled"
            title="Disable all new API key creation"
            description="Prevents users from creating any new API keys."
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
