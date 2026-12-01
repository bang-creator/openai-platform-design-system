import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Popover, type PopoverPlacement } from './Popover';

export default {
  title: 'Default / Shared / Popover',
  parameters: { layout: 'padded' },
};

const PLACEMENTS: Array<[PopoverPlacement, string, string, string]> = [
  ['top', 'Top', 'Top placement', 'Positioned directly above the trigger, horizontally centered.'],
  ['top-start', 'Top-Start', 'Top-Start placement', 'Positioned above the trigger, aligned with its left edge.'],
  ['top-end', 'Top-End', 'Top-End placement', 'Positioned above the trigger, aligned with its right edge.'],
  ['bottom', 'Bottom', 'Bottom placement', 'Positioned directly below the trigger, horizontally centered.'],
  ['bottom-start', 'Bottom-Start', 'Bottom-Start placement', 'Positioned below the trigger, aligned with its left edge.'],
  ['bottom-end', 'Bottom-End', 'Bottom-End placement', 'Positioned below the trigger, aligned with its right edge.'],
  ['left', 'Left', 'Left placement', 'Positioned to the left of the trigger, vertically centered.'],
  ['right', 'Right', 'Right placement', 'Positioned to the right of the trigger, vertically centered.'],
];

export const Default = () => (
  <StoryStage title="Standard Popover Panel (8 Placements & Disabled State)">
    <StorySections>
      <StorySection>
        <div className="ds-row">
          <Popover
            title="Active filters"
            description="Select model types and endpoint configurations."
            trigger={
              <Button variant="secondary" className="ds-popover__trigger">
                <span>Filter parameters</span>
              </Button>
            }
          >
            <div className="ds-stack">
              <Checkbox label="Production models" defaultChecked />
              <Checkbox label="Snapshot endpoints" />
            </div>
          </Popover>
        </div>
      </StorySection>

      <StorySection>
        <div className="ds-popover-placements-grid">
          {PLACEMENTS.map(([placement, label, title, desc]) => (
            <Popover
              key={placement}
              placement={placement}
              title={title}
              description={desc}
              trigger={
                <Button variant="outline" className="ds-popover__trigger">
                  <span>{label}</span>
                </Button>
              }
            />
          ))}
        </div>
      </StorySection>

      <StorySection>
        <div className="ds-row">
          <Popover
            disabled
            title="Disabled"
            trigger={
              <Button variant="secondary" className="ds-popover__trigger" disabled>
                <span>Disabled popover</span>
              </Button>
            }
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
