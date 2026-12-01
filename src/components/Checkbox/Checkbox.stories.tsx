import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Checkbox } from './Checkbox';

export default {
  title: 'Default / Shared / Checkbox',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Indeterminate" defaultChecked="indeterminate" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-checkbox-surface-panel">
          <Checkbox label="Disabled unchecked" disabled />
          <Checkbox label="Disabled checked" defaultChecked disabled />
          <Checkbox label="Disabled indeterminate" defaultChecked="indeterminate" disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
