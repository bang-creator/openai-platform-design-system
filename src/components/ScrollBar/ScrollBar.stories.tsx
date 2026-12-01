import React from 'react';
import { StoryStage } from '../../stories/StoryLayout';
import { Badge } from '../Badge/Badge';
import { ScrollArea } from './ScrollBar';

export default {
  title: 'Default / Shared / Scroll Bar',
  parameters: { layout: 'padded' },
};

const MODELS = [
  ['gpt-4o', 'Omni flagship model for text and vision tasks', '128k'],
  ['gpt-4o-mini', 'Fast, lightweight model for everyday tasks', '128k'],
  ['o1-preview', 'Reasoning model designed for complex problem solving', '128k'],
  ['o1-mini', 'Fast reasoning model optimized for coding & STEM', '128k'],
  ['o3-mini', 'Next-generation high-speed reasoning model', '200k'],
  ['text-embedding-3-large', 'Most capable embedding model for semantic search', '8k'],
  ['text-embedding-3-small', 'High efficiency embedding model for vector storage', '8k'],
  ['dall-e-3', 'High fidelity image generation and refinement', 'Standard'],
  ['whisper-1', 'General-purpose speech recognition and translation', 'Audio'],
] as const;

const JOBS = [
  ['Fine-tune #48', 'Succeeded', 'ft:gpt-4o-mini:custom-b2b', '4 epochs', 'loss 0.142'],
  ['Batch Inference', 'Running', 'batch_98fba71c', '10,000 / 12,500', '45 req/s'],
  ['Vector Store', 'Succeeded', 'vs_88ba21ef', '128 files', '4,890 chunks'],
  ['Evaluations Run', 'Completed', 'eval_prompt_v3', 'accuracy 94.6%', '420ms'],
  ['Model Distillation', 'Queued', 'distill_o3_to_4o', 'o3-mini target', 'pending'],
] as const;

export const Vertical = () => (
  <StoryStage title="Vertical Scroll Bar (Model Catalog & Navigation Menu)">
    <ScrollArea orientation="vertical">
      <ul className="ds-scroll-list">
        {MODELS.map(([title, meta, badge]) => (
          <li key={title} className="ds-scroll-list__item">
            <div className="ds-scroll-list__info">
              <span className="ds-scroll-list__title">{title}</span>
              <span className="ds-scroll-list__meta">{meta}</span>
            </div>
            <Badge size="sm">{badge}</Badge>
          </li>
        ))}
      </ul>
    </ScrollArea>
  </StoryStage>
);

export const Horizontal = () => (
  <StoryStage title="Horizontal Scroll Bar (Resource Rows & Batch Workflows)">
    <ScrollArea orientation="horizontal">
      <div className="ds-scroll-row">
        {JOBS.map(([title, status, meta, m1, m2]) => (
          <div key={title} className="ds-scroll-card">
            <div className="ds-scroll-card__header">
              <span className="ds-scroll-card__title">{title}</span>
              <Badge size="sm">{status}</Badge>
            </div>
            <span className="ds-scroll-card__meta">{meta}</span>
            <div className="ds-scroll-card__metrics">
              <span>{m1}</span>
              <span>·</span>
              <span>{m2}</span>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  </StoryStage>
);
