import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Badge } from './Badge';

export default {
  title: 'Default / Shared / Badge',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Badge tone="default">Default</Badge>
          <Badge tone="green">Green</Badge>
          <Badge tone="red">Red</Badge>
          <Badge tone="blue">Blue</Badge>
          <Badge tone="purple">Purple</Badge>
          <Badge tone="yellow">Yellow</Badge>
          <Badge tone="orange">Orange</Badge>
          <Badge tone="cyan">Cyan</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge tone="default" dot>Default</Badge>
          <Badge tone="green" dot>Online</Badge>
          <Badge tone="red" dot>Failed</Badge>
          <Badge tone="blue" dot>Running</Badge>
          <Badge tone="purple" dot>Processing</Badge>
          <Badge tone="yellow" dot>Warning</Badge>
          <Badge tone="orange" dot>Pending</Badge>
          <Badge tone="cyan" dot>Syncing</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge tone="default" icon="openInNew">Docs </Badge>
          <Badge tone="green" icon="check">Completed </Badge>
          <Badge tone="red" icon="close">Dismiss </Badge>
          <Badge tone="blue" icon="chevronRight">Explore </Badge>
          <Badge tone="purple" icon="info">Features </Badge>
          <Badge tone="yellow" icon="chevronRight">Review </Badge>
          <Badge tone="orange" icon="openInNew">Details </Badge>
          <Badge tone="cyan" icon="chevronRight">Stream </Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge pill circle tone="default">1</Badge>
          <Badge pill circle tone="blue">2</Badge>
          <Badge pill circle tone="cyan">3</Badge>
          <Badge pill circle tone="orange">4</Badge>
          <Badge pill circle tone="green">5</Badge>
          <Badge pill circle tone="red">6</Badge>
          <Badge pill circle tone="purple">7</Badge>
          <Badge pill circle tone="yellow">8</Badge>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Pill = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Badge pill tone="default">Default</Badge>
          <Badge pill tone="green">Green</Badge>
          <Badge pill tone="red">Red</Badge>
          <Badge pill tone="blue">Global</Badge>
          <Badge pill tone="purple">Purple</Badge>
          <Badge pill tone="yellow">Yellow</Badge>
          <Badge pill tone="orange">Orange</Badge>
          <Badge pill tone="cyan">Cyan</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge pill tone="default" dot>Draft</Badge>
          <Badge pill tone="green" dot>Live</Badge>
          <Badge pill tone="red" dot>Offline</Badge>
          <Badge pill tone="blue" dot>Active</Badge>
          <Badge pill tone="purple" dot>Staging</Badge>
          <Badge pill tone="yellow" dot>Degraded</Badge>
          <Badge pill tone="orange" dot>Paused</Badge>
          <Badge pill tone="cyan" dot>Live Stream</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge pill tone="default" icon="openInNew">Docs </Badge>
          <Badge pill tone="green" icon="check">Verified </Badge>
          <Badge pill tone="red" icon="close">Revoked </Badge>
          <Badge pill tone="blue" icon="chevronRight">Global </Badge>
          <Badge pill tone="purple" icon="info">Premium </Badge>
          <Badge pill tone="yellow" icon="chevronRight">Limited </Badge>
          <Badge pill tone="orange" icon="openInNew">Beta </Badge>
          <Badge pill tone="cyan" icon="chevronRight">Preview </Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge pill circle tone="default">1</Badge>
          <Badge pill circle tone="blue">2</Badge>
          <Badge pill circle tone="cyan">3</Badge>
          <Badge pill circle tone="orange">4</Badge>
          <Badge pill circle tone="green">A</Badge>
          <Badge pill circle tone="red">!</Badge>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Small = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Badge size="sm" tone="default">v1.2</Badge>
          <Badge size="sm" tone="green">Pass</Badge>
          <Badge size="sm" tone="red">Fail</Badge>
          <Badge size="sm" tone="blue">New</Badge>
          <Badge size="sm" tone="purple">Pro</Badge>
          <Badge size="sm" tone="yellow">Warn</Badge>
          <Badge size="sm" tone="orange">Tier 1</Badge>
          <Badge size="sm" tone="cyan">Beta</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge size="sm" pill tone="green" dot>Live</Badge>
          <Badge size="sm" pill tone="blue" dot>Sync</Badge>
          <Badge size="sm" pill tone="cyan" dot>Feed</Badge>
          <Badge size="sm" pill tone="red" dot>Error</Badge>
          <Badge size="sm" tone="default" dot>Idle</Badge>
          <Badge size="sm" tone="yellow" dot>Busy</Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge size="sm" tone="default" icon="openInNew">Docs </Badge>
          <Badge size="sm" tone="green" icon="check">Done </Badge>
          <Badge size="sm" tone="red" icon="close">Stop </Badge>
          <Badge size="sm" pill tone="blue" icon="chevronRight">Next </Badge>
          <Badge size="sm" pill tone="purple" icon="info">Info </Badge>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-row">
          <Badge size="sm" pill circle tone="default">1</Badge>
          <Badge size="sm" pill circle tone="blue">2</Badge>
          <Badge size="sm" pill circle tone="cyan">3</Badge>
          <Badge size="sm" pill circle tone="orange">4</Badge>
          <Badge size="sm" pill circle tone="green">5</Badge>
          <Badge size="sm" pill circle tone="red">6</Badge>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
