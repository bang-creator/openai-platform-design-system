import React from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Link } from './Link';

export default {
  title: 'Default / Shared / Link',
  parameters: { layout: 'padded' },
};

export const Default = () => (
  <StoryStage title="Standard Text Link">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <p>
            Explore the complete API reference in the <Link href="#">developer documentation</Link> for parameter schemas.
          </p>
          <div>
            <Link href="#">Explore developer documentation</Link>
          </div>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <p>
            Explore the complete API reference in the{' '}
            <Link href="#" disabled>
              developer documentation
            </Link>{' '}
            for parameter schemas.
          </p>
          <div>
            <Link href="#" disabled>
              Explore developer documentation
            </Link>
          </div>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const External = () => (
  <StoryStage title="External Documentation Link (platform.openai.com Ground Truth)">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <div>
            <Link href="https://platform.openai.com/docs" external>
              Learn about file purposes
            </Link>
          </div>
          <div>
            <Link href="https://platform.openai.com/docs" external>
              View OpenAI Cookbook
            </Link>
          </div>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <div>
            <Link href="#" external disabled>
              Learn about file purposes
            </Link>
          </div>
          <div>
            <Link href="#" external disabled>
              View OpenAI Cookbook
            </Link>
          </div>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);

export const Subtle = () => (
  <StoryStage title="Subtle Secondary Link">
    <StorySections>
      <StorySection>
        <div className="ds-stack">
          <p className="ds-muted">
            Need higher rate limits?{' '}
            <Link href="#" subtle>
              Contact enterprise sales
            </Link>{' '}
            to request custom tier access.
          </p>
          <div>
            <Link href="#" subtle external>
              Terms and policies
            </Link>
          </div>
        </div>
      </StorySection>
      <StorySection>
        <div className="ds-stack">
          <p className="ds-muted">
            Need higher rate limits?{' '}
            <Link href="#" subtle disabled>
              Contact enterprise sales
            </Link>{' '}
            to request custom tier access.
          </p>
          <div>
            <Link href="#" subtle external disabled>
              Terms and policies
            </Link>
          </div>
        </div>
      </StorySection>
    </StorySections>
  </StoryStage>
);
