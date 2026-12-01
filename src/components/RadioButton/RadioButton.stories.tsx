import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { RadioButton, RadioGroup } from './RadioButton';

export default {
  title: 'Default / Shared / Radio Button',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Radio Button States (Vertical Stack & Disabled)">
    <StorySections>
      <StorySection>
        <RadioGroup defaultValue="gpt-4o" name="demo-radio-group" ariaLabel="Model selection">
          <RadioButton value="gpt-4o" label="GPT-4o (High-intelligence flagship)" />
          <RadioButton value="gpt-4o-mini" label="GPT-4o mini (Fast, lightweight tasks)" />
          <RadioButton value="o1-preview" label="o1-preview (Reasoning and coding)" />
        </RadioGroup>
      </StorySection>
      <StorySection>
        <RadioGroup defaultValue="disabled-selected" name="demo-radio-disabled" ariaLabel="Disabled radio states">
          <RadioButton value="disabled-unselected" label="Disabled unselected" disabled />
          <RadioButton value="disabled-selected" label="Disabled selected" disabled />
        </RadioGroup>
      </StorySection>
    </StorySections>
  </StoryStage>
);
