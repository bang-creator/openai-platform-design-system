import React, { useState } from 'react';
import { Icon } from '../../icons/Icon';
import { cn } from '../../primitives/cn';

export interface FileUploaderProps {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  prompt?: string;
  onFilesSelected?: (files: FileList) => void;
  className?: string;
}

export function FileUploader({
  accept,
  multiple,
  disabled = false,
  prompt = 'Upload a file or drag your file here',
  onFilesSelected,
  className,
}: FileUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (disabled || !files || files.length === 0) return;
    setFileName(files[0].name);
    onFilesSelected?.(files);
  };

  return (
    <label
      className={cn('ds-dropzone', dragOver && 'is-dragover', className)}
      data-ds-dropzone=""
      data-disabled={disabled ? 'true' : undefined}
      data-has-file={fileName ? 'true' : undefined}
      onDragOver={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        if (disabled) return;
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
      }}
    >
      <Icon name="cloudUpload" size={22} className="ds-dropzone__icon" />
      <span className="ds-dropzone__text">{prompt}</span>
      {fileName ? (
        <div className="ds-dropzone__file">
          <Icon name="description" size={16} className="ds-dropzone__file-icon" />
          <span className="ds-dropzone__filename">{fileName}</span>
        </div>
      ) : null}
      <input
        type="file"
        className="ds-dropzone__input"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => handleFiles(e.target.files)}
      />
    </label>
  );
}

export interface FileItemProps {
  name: string;
  meta?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function FileItem({ name, meta, action, className }: FileItemProps) {
  return (
    <div className={cn('ds-file-item', className)}>
      <div className="ds-flex ds-items-center ds-gap-2">
        <Icon name="description" size={16} />
        <span>{name}</span>
      </div>
      {meta ? <span className="ds-text-secondary">{meta}</span> : null}
      {action}
    </div>
  );
}
