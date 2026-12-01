import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Breadcrumb } from './Breadcrumb';

export default {
  title: 'Default / Shared / Breadcrumb',
  parameters: { layout: 'padded' },
};

const PROMPT_OPTIONS = [
  { value: 'New audio prompt', label: 'New audio prompt' },
  { value: 'Customer support assistant', label: 'Customer support assistant' },
  { value: 'Voice translation bot', label: 'Voice translation bot' },
  { value: 'Interactive storytelling', label: 'Interactive storytelling' },
];

const CASE_OPTIONS = [
  { value: 'Scenario', label: 'Scenario' },
  { value: 'Evidence', label: 'Evidence' },
  { value: 'Negotiation', label: 'Negotiation' },
  { value: 'Export', label: 'Export' },
];

export const Default = () => (
  <StoryStage title="Realtime Audio Edit Header (https://platform.openai.com/audio/realtime/edit)">
    <StorySections>
      <StorySection>
        <Breadcrumb
          items={[
            { label: 'Realtime' },
            { label: 'New audio prompt', options: PROMPT_OPTIONS },
          ]}
          badge={{ label: 'Draft', icon: 'edit' }}
        />
      </StorySection>
      <StorySection>
        <Breadcrumb
          items={[
            { label: 'Realtime', disabled: true },
            { label: 'New audio prompt', options: PROMPT_OPTIONS, disabled: true },
          ]}
          badge={{ label: 'Draft', icon: 'edit', disabled: true }}
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Standard = () => (
  <StoryStage title="Standard Hierarchy (Platform Navigation)">
    <StorySections>
      <StorySection>
        <Breadcrumb
          items={[
            { label: 'Workspace' },
            { label: 'Audio' },
            { label: 'Realtime', current: true },
          ]}
        />
      </StorySection>
      <StorySection>
        <Breadcrumb
          items={[
            { label: 'Workspace', disabled: true },
            { label: 'Audio', disabled: true },
            { label: 'Realtime', current: true, disabled: true },
          ]}
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Heading = () => (
  <StoryStage title="Page Heading Breadcrumb (.ds-breadcrumb--heading)">
    <StorySections>
      <StorySection>
        <Breadcrumb
          heading
          items={[
            { label: 'Cases' },
            { label: 'Scenario', options: CASE_OPTIONS },
          ]}
        />
      </StorySection>
      <StorySection>
        <Breadcrumb
          heading
          items={[
            { label: 'Projects' },
            { label: 'Production API', current: true },
          ]}
        />
      </StorySection>
      <StorySection>
        <Breadcrumb
          heading
          items={[
            { label: 'Cases', disabled: true },
            { label: 'Scenario', options: CASE_OPTIONS, disabled: true },
          ]}
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);
