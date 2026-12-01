import React, { useState } from 'react';
import { StorySection, StorySections, StoryStage } from '../../stories/StoryLayout';
import { Button } from '../Button/Button';
import { Textarea } from '../TextInput/TextInput';
import { DialogClose, Modal } from './Modal';

export default {
  title: 'Default / Shared / Modal',
  parameters: { layout: 'padded' },
};

export const Default = () => {
  const [open, setOpen] = useState(false);
  const [domains, setDomains] = useState('');

  return (
    <StoryStage>
      <StorySections>
        <StorySection>
          <div className="ds-stack">
            <div className="ds-row">
              <Button variant="primary" onClick={() => setOpen(true)}>
                <span>Add allowed domains</span>
              </Button>
              <Button variant="primary" disabled>
                <span>Add allowed domains</span>
              </Button>
            </div>

            <div className="ds-dialog">
              <div className="ds-dialog__header">
                <h3 className="ds-dialog__title">Add allowed domains</h3>
                <p className="ds-dialog__description">Generate a public key for use on the specified domains.</p>
              </div>
              <div className="ds-dialog__body">
                <Textarea placeholder="example.com, example-staging.com" rows={3} />
                <div className="ds-dialog__counter">0/20</div>
              </div>
              <div className="ds-dialog__footer">
                <Button variant="secondary">Cancel</Button>
                <Button variant="primary">Generate key</Button>
              </div>
            </div>

            <Modal
              open={open}
              onOpenChange={setOpen}
              title="Add allowed domains"
              description="Generate a public key for use on the specified domains."
              footer={
                <>
                  <DialogClose>
                    <Button variant="secondary">Cancel</Button>
                  </DialogClose>
                  <Button variant="primary" onClick={() => setOpen(false)}>
                    Generate key
                  </Button>
                </>
              }
            >
              <Textarea
                placeholder="example.com, example-staging.com"
                rows={3}
                value={domains}
                onChange={(e) => setDomains(e.target.value)}
              />
              <div className="ds-dialog__counter">{domains.length}/20</div>
            </Modal>
          </div>
        </StorySection>
      </StorySections>
    </StoryStage>
  );
};

export const Destructive = () => {
  const [open, setOpen] = useState(false);

  return (
    <StoryStage>
      <StorySections>
        <StorySection>
          <div className="ds-stack">
            <div className="ds-row">
              <Button variant="danger" onClick={() => setOpen(true)}>
                <span>Revoke API key</span>
              </Button>
              <Button variant="danger" disabled>
                <span>Revoke API key</span>
              </Button>
            </div>

            <div className="ds-dialog">
              <div className="ds-dialog__header">
                <h3 className="ds-dialog__title">Revoke secret key</h3>
                <p className="ds-dialog__description">
                  Are you sure you want to revoke key <strong>sk-prod-2048</strong>? Any application relying on this token will immediately fail with a 401 Unauthorized error.
                </p>
              </div>
              <div className="ds-dialog__footer">
                <Button variant="secondary">Cancel</Button>
                <Button variant="danger">Revoke key</Button>
              </div>
            </div>

            <Modal
              open={open}
              onOpenChange={setOpen}
              title="Revoke secret key"
              description={
                <>
                  Are you sure you want to revoke key <strong>sk-prod-2048</strong>? Any application relying on this token will immediately fail with a 401 Unauthorized error.
                </>
              }
              footer={
                <>
                  <DialogClose>
                    <Button variant="secondary">Cancel</Button>
                  </DialogClose>
                  <Button variant="danger" onClick={() => setOpen(false)}>
                    Revoke key
                  </Button>
                </>
              }
            />
          </div>
        </StorySection>
      </StorySections>
    </StoryStage>
  );
};
