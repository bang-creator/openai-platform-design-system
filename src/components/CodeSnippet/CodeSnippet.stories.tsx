import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { CodeSnippet } from './CodeSnippet';

export default {
  title: 'Default / Shared / Code Snippet',
  parameters: { layout: 'padded' },
};

export const Singleline = () => (
  <StoryStage title="Singleline Code Snippet (Terminal Commands & API Endpoints)">
    <div className="ds-code-snippet-group">
      <CodeSnippet variant="singleline" prompt="$" code="npm install openai" copyAriaLabel="Copy command" />
      <CodeSnippet variant="singleline" prompt="$" code="pip install openai" copyAriaLabel="Copy command" />
      <CodeSnippet variant="singleline" code="https://api.openai.com/v1/chat/completions" copyAriaLabel="Copy endpoint" />
      <CodeSnippet
        variant="singleline"
        prompt="$"
        code='export OPENAI_API_KEY="sk-proj-abc123xyz"'
        copyAriaLabel="Copy export"
      />
    </div>
  </StoryStage>
);

export const Inline = () => (
  <StoryStage title="Inline Code Snippet (Prose Documentation)">
    <div className="ds-code-snippet-prose">
      <p>
        All API requests require authentication. Pass your secret key in the HTTP request via the{' '}
        <CodeSnippet variant="inline">Authorization: Bearer $OPENAI_API_KEY</CodeSnippet> header. When requesting
        streaming tokens, set <CodeSnippet variant="inline">stream: true</CodeSnippet> in the body payload.
      </p>
      <p>
        Supported models include <CodeSnippet variant="inline">gpt-4o</CodeSnippet>,{' '}
        <CodeSnippet variant="inline">gpt-4o-mini</CodeSnippet>, and <CodeSnippet variant="inline">o3-mini</CodeSnippet>{' '}
        for high-speed reasoning tasks.
      </p>
    </div>
  </StoryStage>
);

export const Multiline = () => (
  <StoryStage title="Multiline Code Snippet (Syntax Highlighted SDK & API Payloads)">
    <div className="ds-code-snippet-group">
      <CodeSnippet variant="multiline" language="python" lineCount={12}>
        <span className="ds-code-token--keyword">from</span> openai <span className="ds-code-token--keyword">import</span> OpenAI
        {'\n\n'}
        client = <span className="ds-code-token--function">OpenAI</span>()
        {'\n\n'}
        completion = client.chat.completions.<span className="ds-code-token--function">create</span>({'\n'}
        {'    '}model=<span className="ds-code-token--string">"gpt-4o"</span>,{'\n'}
        {'    '}messages=[{'\n'}
        {'        '}{'{'}<span className="ds-code-token--string">"role"</span>: <span className="ds-code-token--string">"developer"</span>, <span className="ds-code-token--string">"content"</span>: <span className="ds-code-token--string">"You are a helpful assistant."</span>{'}'},{'\n'}
        {'        '}{'{'}<span className="ds-code-token--string">"role"</span>: <span className="ds-code-token--string">"user"</span>, <span className="ds-code-token--string">"content"</span>: <span className="ds-code-token--string">"Write a haiku about artificial intelligence."</span>{'}'}{'\n'}
        {'    '}]{'\n'}
        ){'\n\n'}
        <span className="ds-code-token--function">print</span>(completion.choices[<span className="ds-code-token--number">0</span>].message.content)
      </CodeSnippet>

      <CodeSnippet variant="multiline" language="bash" lineCount={5}>
        curl https://api.openai.com/v1/chat/completions \{'\n'}
        {'  '}-H <span className="ds-code-token--string">"Content-Type: application/json"</span> \{'\n'}
        {'  '}-H <span className="ds-code-token--string">"Authorization: Bearer $OPENAI_API_KEY"</span> \{'\n'}
        {'  '}-d <span className="ds-code-token--string">{'\'{"model": "gpt-4o", "messages": [{"role": "user", "content": "Hello!"}]}\''}</span>
      </CodeSnippet>
    </div>
  </StoryStage>
);
