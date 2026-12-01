import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { InlinePagination, Pagination } from './Pagination';

export default {
  title: 'Default / Shared / Pagination',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Table Footer Pagination">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <Pagination defaultPage={1} totalPages={10} />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <Pagination defaultPage={1} totalPages={10} disabled />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Inline = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <InlinePagination defaultPage={1} pageSize={10} totalItems={42} entityLabel="invoices" ariaLabel="Invoices pagination" />
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <InlinePagination defaultPage={1} pageSize={10} totalItems={1} entityLabel="invoices" disabled ariaLabel="Disabled pagination" />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
