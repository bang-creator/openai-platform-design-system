import React from 'react';
import { Icon } from '../../icons/Icon';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Tooltip, type TooltipPlacement } from './Tooltip';

export default {
  title: 'Default / Shared / Tool Tips',
  parameters: { layout: 'padded' },
};

const PLACEMENTS: Array<[TooltipPlacement, string, string]> = [
  ['top', 'Top', 'Tooltip on top'],
  ['top-start', 'Top-Start', 'Tooltip on top-start'],
  ['top-end', 'Top-End', 'Tooltip on top-end'],
  ['bottom', 'Bottom', 'Tooltip on bottom'],
  ['bottom-start', 'Bottom-Start', 'Tooltip on bottom-start'],
  ['bottom-end', 'Bottom-End', 'Tooltip on bottom-end'],
  ['left', 'Left', 'Tooltip on left'],
  ['right', 'Right', 'Tooltip on right'],
];

export const Default = () => (
  <StoryStage title="Info Tooltip (Interactive, 8 Placements & Disabled State)">
    <StorySections>
      <StorySection>
        <div className="ds-tooltip-demo-row">
          <Tooltip content="Automatic prompt caching retains prefix tokens for 5 minutes." placement="top">
            <button className="ds-icon-button ds-icon-button--ghost" type="button" aria-label="Information">
              <Icon name="info" size={16} />
            </button>
          </Tooltip>
          <span className="ds-muted">Hover or focus the info icon to reveal tooltip</span>
        </div>
      </StorySection>

      <StorySection>
        <div className="ds-tooltip-placements-grid">
          {PLACEMENTS.map(([placement, label, text]) => (
            <div key={placement} className="ds-tooltip-placement-item">
              <Tooltip content={text} placement={placement} open>
                <button className="ds-icon-button ds-icon-button--ghost" type="button" aria-label={label}>
                  <Icon name="info" size={16} />
                </button>
              </Tooltip>
              <span className="ds-tooltip-placement-label">{label}</span>
            </div>
          ))}
        </div>
      </StorySection>

      <StorySection>
        <div className="ds-tooltip-demo-row">
          <Tooltip content="Disabled action tooltip" disabled>
            <button className="ds-icon-button ds-icon-button--ghost" type="button" aria-label="Information (Disabled)" disabled>
              <Icon name="info" size={16} />
            </button>
          </Tooltip>
          <span className="ds-muted">Disabled info button displays unavailable cursor without tooltip</span>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
