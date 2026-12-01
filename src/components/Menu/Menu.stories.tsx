import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Menu } from './Menu';

export default {
  title: 'Default / Shared / Menu',
  parameters: { layout: 'padded' },
};

export const Default = () => {
  const [api, setApi] = useState('responses');
  return (
    <StoryStage title="Chat Overflow Action Menu (https://platform.openai.com/chat/edit?models=gpt-6-astra)">
      <StorySections>
        <StorySection>
          <Menu
            defaultOpen
            radioValue={api}
            onRadioChange={setApi}
            trigger={
              <button type="button" className="ds-menu__trigger--icon ds-menu__trigger" aria-label="More options">
                <Icon name="moreHoriz" size={16} />
              </button>
            }
            items={[
              { type: 'header', label: 'API' },
              { type: 'radio', value: 'responses', label: 'Responses' },
              { type: 'radio', value: 'chat-completions', label: 'Chat Completions' },
              { type: 'separator' },
              { type: 'item', label: 'Optimize', icon: 'bolt' },
              { type: 'item', label: 'Evaluate', icon: 'adjust' },
              { type: 'item', label: 'History', icon: 'history' },
              { type: 'separator' },
              { type: 'item', label: 'Publish prompt', icon: 'arrowUpward' },
            ]}
          />
        </StorySection>
        <StorySection>
          <Menu
            disabled
            trigger={
              <button type="button" className="ds-menu__trigger--icon ds-menu__trigger" aria-label="More options" disabled>
                <Icon name="moreHoriz" size={16} />
              </button>
            }
            items={[]}
          />
        </StorySection>
      </StorySections>
    </StoryStage>
  );
};

export const Arrow = () => (
  <StoryStage title="Action Menu with Chevron Trigger (https://platform.openai.com/chat/edit?models=gpt-6-astra)">
    <StorySections>
      <StorySection>
        <Menu
          defaultOpen
          trigger={
            <button type="button" className="ds-button ds-button--secondary ds-menu__trigger">
              <span className="ds-menu__icon">
                <Icon name="copy" size={14} />
              </span>
              <span>Copy Markdown</span>
              <span className="ds-menu__chevron" aria-hidden="true">
                <Icon name="chevronDown" size={12} />
              </span>
            </button>
          }
          items={[
            { type: 'item', label: 'Open in ChatGPT', icon: 'smartToy', trailingIcon: 'openInNew' },
            { type: 'separator' },
            { type: 'item', label: 'Copy Markdown', icon: 'copy' },
            { type: 'item', label: 'View as Markdown', icon: 'code', trailingIcon: 'openInNew' },
          ]}
        />
      </StorySection>
      <StorySection>
        <Menu
          disabled
          trigger={
            <button type="button" className="ds-button ds-button--secondary ds-menu__trigger" disabled>
              <span className="ds-menu__icon">
                <Icon name="copy" size={14} />
              </span>
              <span>Copy Markdown</span>
              <span className="ds-menu__chevron" aria-hidden="true">
                <Icon name="chevronDown" size={12} />
              </span>
            </button>
          }
          items={[]}
        />
      </StorySection>
    </StorySections>
  </StoryStage>
);
