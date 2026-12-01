import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { FileUploader } from './FileUploader';

export default {
  title: 'Default / Shared / File Uploader',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Interactive File Uploader Dropzone">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <FileUploader />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <FileUploader disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
