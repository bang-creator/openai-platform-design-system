import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { Slider } from './Slider';

export default {
  title: 'Default / Shared / Slider',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Standard Range Slider (No Readout)">
    <div className="ds-stack">
      <Slider label="Number of images" min={1} max={4} step={1} defaultValue={3} />
      <Slider label="Temperature" min={0} max={2} step={0.05} defaultValue={0.7} />
    </div>
  </StoryStage>
);

export const WithReadout = () => (
  <StoryStage title="Range Slider with Readout (Inline Row)">
    <div className="ds-stack">
      <Slider label="Number of images" min={1} max={4} step={1} defaultValue={3} showReadout />
      <Slider label="Temperature" min={0} max={2} step={0.05} defaultValue={0.7} showReadout decimals={2} />
      <Slider label="Top P" min={0} max={1} step={0.01} defaultValue={1.0} showReadout decimals={2} />
    </div>
  </StoryStage>
);
