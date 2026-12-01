import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { ContentSwitcher } from '../ContentSwitcher/ContentSwitcher';
import { Dropdown } from '../Dropdown/Dropdown';
import { Slider } from '../Slider/Slider';
import { Toggle } from '../Toggle/Toggle';
import { FormPanel, FormRow, FormSection } from './Form';

export default {
  title: 'Default / Shared / Form',
  parameters: { layout: 'padded' },
};

function RealtimeEditPanel({ disabled = false }: { disabled?: boolean }) {
  return (
    <FormPanel disabled={disabled}>
      <FormSection title="Model" defaultOpen>
        <FormRow label="Model">
          <Dropdown
            disabled={disabled}
            defaultValue="gpt-realtime-2"
            options={[
              { value: 'gpt-realtime-2', label: 'gpt-realtime-2' },
              { value: 'gpt-realtime', label: 'gpt-realtime' },
              { value: 'gpt-4o-realtime-preview', label: 'gpt-4o-realtime-preview' },
            ]}
          />
        </FormRow>
        <FormRow label="User transcript model">
          <Dropdown
            disabled={disabled}
            defaultValue="gpt-realtime-whisper"
            options={[
              { value: 'gpt-realtime-whisper', label: 'gpt-realtime-whisper' },
              { value: 'whisper-1', label: 'whisper-1' },
            ]}
          />
        </FormRow>
        <FormRow label="Max tokens" stack helperText="Uses the model maximum.">
          <ContentSwitcher
            size="sm"
            ariaLabel="Max tokens"
            defaultValue="unlimited"
            options={[
              { value: 'custom', label: 'Custom', disabled },
              { value: 'unlimited', label: 'Unlimited', disabled },
            ]}
          />
        </FormRow>
      </FormSection>

      <FormSection title="Audio" defaultOpen>
        <FormRow label="Voice">
          <Dropdown
            disabled={disabled}
            defaultValue="Marin"
            options={['Marin', 'Alloy', 'Echo', 'Fable', 'Onyx', 'Nova', 'Shimmer'].map((v) => ({
              value: v,
              label: v,
            }))}
          />
        </FormRow>
        <FormRow label="Noise reduction">
          <Dropdown
            disabled={disabled}
            defaultValue="far-field"
            options={[
              { value: 'far-field', label: 'Far field' },
              { value: 'near-field', label: 'Near field' },
              { value: 'disabled', label: 'Disabled' },
            ]}
          />
        </FormRow>
      </FormSection>

      <FormSection title="Conversation behavior" defaultOpen>
        <FormRow
          label={
            <>
              Automatic turn
              <br />
              detection
            </>
          }
        >
          <Dropdown
            disabled={disabled}
            defaultValue="normal"
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'semantic', label: 'Semantic (advanced)' },
              { value: 'disabled', label: 'Disabled' },
            ]}
          />
        </FormRow>
        <FormRow label="Threshold">
          <Slider
            compactForm
            min={0}
            max={1}
            step={0.01}
            defaultValue={0.5}
            decimals={2}
            showReadout
            disabled={disabled}
            ariaLabel="Threshold"
          />
        </FormRow>
        <FormRow label="Prefix padding">
          <Slider
            compactForm
            min={0}
            max={1000}
            step={50}
            defaultValue={300}
            unit="ms"
            showReadout
            disabled={disabled}
            ariaLabel="Prefix padding"
          />
        </FormRow>
        <FormRow label="Silence duration">
          <Slider
            compactForm
            min={0}
            max={2000}
            step={50}
            defaultValue={500}
            unit="ms"
            showReadout
            disabled={disabled}
            ariaLabel="Silence duration"
          />
        </FormRow>
        <FormRow label="Idle timeout">
          <Toggle defaultChecked={false} disabled={disabled} ariaLabel="Idle timeout" />
        </FormRow>
      </FormSection>

      <FormSection title="Tools" defaultOpen>
        <FormRow label="Functions">
          <Toggle defaultChecked={true} disabled={disabled} ariaLabel="Functions" />
        </FormRow>
        <FormRow label="MCP servers">
          <Toggle defaultChecked={false} disabled={disabled} ariaLabel="MCP servers" />
        </FormRow>
      </FormSection>
    </FormPanel>
  );
}

export const Default = () => (
  <StoryStage title="Realtime Audio Edit Form (https://platform.openai.com/audio/realtime/edit)">
    <StorySections>
      <StorySection>
        <RealtimeEditPanel />
      </StorySection>
      <StorySection>
        <RealtimeEditPanel disabled />
      </StorySection>
    </StorySections>
  </StoryStage>
);
