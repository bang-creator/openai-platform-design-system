import React from 'react';
import { Icon } from '../../icons/Icon';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { ActionButton, Button, type ButtonSize, type ButtonVariant } from './Button';

export default {
  title: 'Default / Shared / Button',
  parameters: { layout: 'padded' },
};

const STYLES: Array<{
  title: string;
  variant: ButtonVariant;
  label: string;
  leadIcon?: 'add' | 'delete' | 'bolt';
  trailIcon?: 'arrowForward' | 'delete' | 'bolt';
  leadFilled?: boolean;
}> = [
  { title: 'Primary', variant: 'primary', label: 'Primary', leadIcon: 'add', trailIcon: 'arrowForward' },
  { title: 'Action', variant: 'accent', label: 'Action', leadIcon: 'add', trailIcon: 'arrowForward' },
  { title: 'Secondary', variant: 'secondary', label: 'Secondary', leadIcon: 'add', trailIcon: 'arrowForward' },
  { title: 'Outline', variant: 'outline', label: 'Outline', leadIcon: 'add', trailIcon: 'arrowForward' },
  { title: 'Ghost', variant: 'ghost', label: 'Ghost', leadIcon: 'add', trailIcon: 'arrowForward' },
  { title: 'Danger', variant: 'danger', label: 'Danger', leadIcon: 'delete', trailIcon: 'delete' },
  { title: 'Danger Solid', variant: 'danger-solid', label: 'Delete', leadIcon: 'delete', trailIcon: 'delete' },
  { title: 'Ultrafast', variant: 'ultra', label: 'Ultrafast', leadIcon: 'bolt', trailIcon: 'bolt', leadFilled: true },
];

function ButtonMatrix({ size = 'md', pill = false }: { size?: ButtonSize; pill?: boolean }) {
  return (
    <StorySections>
      {STYLES.map((s) => (
        <StorySection key={s.title} title={s.title}>
          <div className="ds-row">
            <Button variant={s.variant} size={size} pill={pill}>
              <span>{s.label}</span>
            </Button>
            <Button variant={s.variant} size={size} pill={pill}>
              <Icon name={s.leadIcon || 'add'} size={16} filled={s.leadFilled} />
              <span>{s.label}</span>
            </Button>
            <Button variant={s.variant} size={size} pill={pill}>
              <span>{s.label}</span>
              <Icon name={s.trailIcon || 'arrowForward'} size={16} filled={s.leadFilled} />
            </Button>
            <Button variant={s.variant} size={size} pill={pill}>
              <Icon name={s.leadIcon || 'add'} size={16} filled={s.leadFilled} />
              <span>{s.label}</span>
              <Icon name={s.trailIcon || 'arrowForward'} size={16} filled={s.leadFilled} />
            </Button>
            <Button variant={s.variant} size={size} pill={pill} iconOnly aria-label={s.label}>
              <Icon name={s.leadIcon || 'add'} size={16} filled={s.leadFilled} />
            </Button>
            <Button variant={s.variant} size={size} pill={pill} disabled>
              <span>Disabled</span>
            </Button>
            <Button variant={s.variant} size={size} pill={pill} loading>
              <span>Loading…</span>
            </Button>
            <ActionButton variant={s.variant} size={size} pill={pill} />
          </div>
        </StorySection>
      ))}
    </StorySections>
  );
}

export const Default = () => (
  <StoryStage title="Default (32 px)">
    <ButtonMatrix />
  </StoryStage>
);

export const Pill = () => (
  <StoryStage title="Pill (border-radius: full)">
    <ButtonMatrix pill />
  </StoryStage>
);

export const Small = () => (
  <StoryStage title="Small (28 px)">
    <ButtonMatrix size="sm" />
  </StoryStage>
);

export const SmallPill = () => (
  <StoryStage title="Small Pill (28 px, border-radius: full)">
    <ButtonMatrix size="sm" pill />
  </StoryStage>
);
