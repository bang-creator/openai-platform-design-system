import React from 'react';
import { Icon } from '../../icons/Icon';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { InputGroup, TextInput, Textarea } from './TextInput';

export default {
  title: 'Default / Shared / Text Input',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Standard Text Input (32px Compact)">
    <div className="ds-stack">
      <TextInput label="Project name" placeholder="e.g. Acme Production API" />
    </div>
  </StoryStage>
);

export const WithHelper = () => (
  <StoryStage title="Text Input with Helper Description">
    <div className="ds-stack">
      <TextInput
        label="Endpoint URL"
        defaultValue="https://api.openai.com/v1"
        placeholder="https://..."
        helperText="The base URL used for SDK client requests"
      />
    </div>
  </StoryStage>
);

export const Small = () => (
  <StoryStage title="Small Size (28px)">
    <div className="ds-stack">
      <TextInput label="Key alias" size="sm" placeholder="Short identifier" />
    </div>
  </StoryStage>
);

export const Pill = () => (
  <StoryStage title="Pill Shape (Full Radius)">
    <div className="ds-stack">
      <TextInput label="Filter tags" pill placeholder="Type tag and press enter..." />
    </div>
  </StoryStage>
);

export const Invalid = () => (
  <StoryStage title="Validation Error State">
    <div className="ds-stack">
      <TextInput
        label="API Key Name"
        defaultValue=""
        invalid
        placeholder="Required key name"
        errorText="Key name cannot be empty"
      />
      <InputGroup
        label="Monthly budget limit"
        prefix="$"
        defaultValue="-50"
        invalid
        aria-label="Monthly budget limit"
        errorText="Enter a positive budget amount"
      />
    </div>
  </StoryStage>
);

export const WithClearButton = () => (
  <StoryStage title="Clearable Input (type to reveal ×)">
    <div className="ds-stack">
      <TextInput
        label="Search or filter"
        clearable
        defaultValue="fine-tune-gpt-4o"
        placeholder="Enter query..."
      />
      <TextInput
        label="Disabled"
        clearable
        disabled
        defaultValue="locked-query"
        placeholder="Enter query..."
      />
    </div>
  </StoryStage>
);

export const Disabled = () => (
  <StoryStage title="Disabled Input">
    <div className="ds-stack">
      <TextInput label="Organization ID" defaultValue="org-9xK2048XmzL" disabled />
    </div>
  </StoryStage>
);

export const Password = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <TextInput
            label="API Secret Token"
            passwordToggle
            defaultValue="sk-antigravity-999-sec"
            placeholder="Enter API secret"
          />
          <TextInput
            label="Disabled"
            passwordToggle
            disabled
            defaultValue="sk-antigravity-locked"
            placeholder="Enter API secret"
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithSupportIcon = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <InputGroup
            label="Monthly budget limit"
            prefix="$"
            defaultValue="100"
            placeholder="0"
            aria-label="Monthly budget limit"
          />
          <InputGroup
            label="Key alias"
            prefix={<Icon name="key" size={14} filled />}
            placeholder="e.g. staging-vector-store-key"
            aria-label="Key alias"
          />
          <InputGroup
            label="Disabled"
            prefix="$"
            defaultValue="500"
            disabled
            aria-label="Allocated credit tier"
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const WithUnit = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <InputGroup
            label="Confidence threshold"
            defaultValue="80"
            placeholder="0"
            inputMode="numeric"
            unit="%"
            aria-label="Confidence threshold"
          />
          <InputGroup
            label="Request timeout"
            defaultValue="30,000"
            placeholder="0"
            inputMode="numeric"
            unit="ms"
            aria-label="Request timeout"
          />
          <InputGroup
            label="Disabled"
            defaultValue="100"
            disabled
            unit="%"
            aria-label="Fixed quota allocation"
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Multiline = () => (
  <StoryStage>
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <Textarea
            label="Notification email recipients"
            placeholder="alerts@acme.com"
            aria-label="Notification email recipients"
          />
          <Textarea
            label="Invalid"
            invalid
            defaultValue="invalid-email-address"
            aria-label="Alert recipients with error"
            errorText="Enter valid email addresses"
          />
          <Textarea
            label="Disabled"
            disabled
            defaultValue="security-alerts@acme.com"
            aria-label="System notification channel"
          />
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
