import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Dropdown, type DropdownOption } from './Dropdown';

export default {
  title: 'Default / Shared / Dropdown',
  parameters: { layout: 'padded' },
};

const DENSITY_OPTIONS: DropdownOption[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'compact', label: 'Compact' },
  { value: 'expanded', label: 'Expanded' },
  { value: 'custom', label: 'Custom' },
];

const MODEL_OPTIONS: DropdownOption[] = [
  { value: 'gpt-4.1-mini', label: 'gpt-4.1-mini' },
  { value: 'gpt-4.1-mini-2025-04-14', label: 'gpt-4.1-mini-2025-04-14' },
  { value: 'gpt-4o', label: 'gpt-4o' },
  { value: 'gpt-4o-2024-08-06', label: 'gpt-4o-2024-08-06' },
  { value: 'gpt-4o-2024-11-20', label: 'gpt-4o-2024-11-20' },
  { value: 'gpt-4o-mini', label: 'gpt-4o-mini' },
  { value: 'gpt-4o-mini-2024-07-18', label: 'gpt-4o-mini-2024-07-18' },
  { value: 'o1', label: 'o1' },
  { value: 'o1-mini', label: 'o1-mini' },
  { value: 'o3-mini', label: 'o3-mini' },
];

export const Default = () => (
  <StoryStage title="Standard Dropdown (Expand Without Search)">
    <StorySections>
      <StorySection>
        <Dropdown options={DENSITY_OPTIONS} defaultValue="standard" />
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <label>
            <span className="ds-label">Models</span>
            <Dropdown
              multiple
              placeholder="Select models..."
              defaultValue={['gpt-4.1-mini-2025-04-14', 'gpt-4o-2024-11-20']}
              options={MODEL_OPTIONS}
            />
          </label>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Dropdown options={DENSITY_OPTIONS} defaultValue="standard" disabled />
          <Dropdown
            multiple
            placeholder="Select models..."
            defaultValue={['gpt-4.1-mini-2025-04-14', 'gpt-4o-2024-11-20']}
            options={MODEL_OPTIONS}
            disabled
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithSearch = () => (
  <StoryStage title="Searchable Dropdown (platform.openai.com Ground Truth)">
    <StorySections>
      <StorySection>
        <Dropdown
          searchable
          placeholder="Select model"
          options={MODEL_OPTIONS.slice(0, 6)}
          searchPlaceholder="Search..."
        />
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <label>
            <span className="ds-label">Models</span>
            <Dropdown
              multiple
              searchable
              defaultOpen
              placeholder="Select models..."
              defaultValue={['gpt-4.1-mini-2025-04-14', 'gpt-4o-2024-11-20']}
              options={MODEL_OPTIONS}
              searchPlaceholder="Search..."
            />
          </label>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <label>
            <span className="ds-label">Models</span>
            <Dropdown
              multiple
              disabled
              placeholder="Select models..."
              defaultValue={['gpt-4.1-mini-2025-04-14', 'gpt-4o-2024-11-20']}
              options={MODEL_OPTIONS}
            />
          </label>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
