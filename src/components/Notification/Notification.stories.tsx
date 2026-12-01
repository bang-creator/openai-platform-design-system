import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Button } from '../Button/Button';
import { Callout as CalloutComponent, Toast as ToastComponent, ToastViewport, useToastQueue } from './Notification';

export default {
  title: 'Default / Shared / Notification',
  parameters: { layout: 'padded' },
};

export const Callout = () => (
  <StoryStage title="Inline Callout Banners (platform.openai.com Ground Truth)">
    <StorySections>
      <StorySection>
        <CalloutComponent tone="default">
          Start simple. Do not over-prompt upfront. Begin with a minimal prompt, run evaluations, then add instructions only for behaviors that fail in testing.
        </CalloutComponent>
      </StorySection>
      <StorySection>
        <CalloutComponent tone="info">
          Evaluation run queued. Token usage and latency metrics will appear once the batch finishes.
        </CalloutComponent>
      </StorySection>
      <StorySection>
        <CalloutComponent tone="warning">
          Approaching monthly budget threshold. Organization has consumed 85% of allocated credit for November 2026.
        </CalloutComponent>
      </StorySection>
      <StorySection>
        <CalloutComponent tone="orange">
          Review pending organization verification before enabling production webhooks.
        </CalloutComponent>
      </StorySection>
      <StorySection>
        <CalloutComponent tone="danger">
          Payment method required. Automatic recurring invoice failed. Requests are restricted until payment details are updated.
        </CalloutComponent>
      </StorySection>
      <StorySection>
        <CalloutComponent tone="success">
          Model fine-tuning completed. Custom snapshot <code>ft:gpt-4o-mini-2024-07-18:custom:v2</code> is ready for deployment.
        </CalloutComponent>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Toast = () => {
  const { toasts, show, dismiss } = useToastQueue();

  return (
    <StoryStage title="Toast Notifications — 5 States (Default, Success, Warning, Error, Information)">
      <StorySections>
        <StorySection>
          <div className="ds-stack">
            <ToastComponent inline tone="default" onDismiss={() => {}}>
              Default notification: system maintenance scheduled for midnight UTC.
            </ToastComponent>
            <ToastComponent inline tone="success" onDismiss={() => {}}>
              Changes saved successfully. Model snapshot ft:gpt-4o ready.
            </ToastComponent>
            <ToastComponent inline tone="warning" onDismiss={() => {}}>
              API rate limit threshold: 85% of monthly credit consumed.
            </ToastComponent>
            <ToastComponent inline tone="error" onDismiss={() => {}}>
              Failed to generate secret key. Please verify your permissions.
            </ToastComponent>
            <ToastComponent inline tone="info" onDismiss={() => {}}>
              API secret key sk-prod-2048 copied to clipboard.
            </ToastComponent>
          </div>
        </StorySection>

        <StorySection>
          <div className="ds-row">
            <Button variant="secondary" onClick={() => show('default', 'Default notification: system maintenance scheduled.')}>
              Show Default
            </Button>
            <Button variant="secondary" onClick={() => show('success', 'Changes saved successfully.')}>
              Show Success
            </Button>
            <Button variant="secondary" onClick={() => show('warning', 'API rate limit threshold: 85% consumed.')}>
              Show Warning
            </Button>
            <Button variant="secondary" onClick={() => show('error', 'Failed to generate secret key.')}>
              Show Error
            </Button>
            <Button variant="secondary" onClick={() => show('info', 'Key sk-prod-2048 copied to clipboard.')}>
              Show Info
            </Button>
          </div>
          <ToastViewport toasts={toasts} onDismiss={dismiss} />
        </StorySection>

        <StorySection>
          <div>
            <Button variant="secondary" disabled>
              Show Floating Toast
            </Button>
          </div>
        </StorySection>
      </StorySections>
    </StoryStage>
  );
};
