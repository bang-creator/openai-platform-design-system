import React from 'react';
import { DropdownMenu } from 'radix-ui';
import { Icon } from '../../icons/Icon';
import type { IconName } from '../../icons/paths';
import { cn } from '../../primitives/cn';

export interface MenuEntry {
  type?: 'item' | 'radio' | 'separator' | 'header';
  id?: string;
  label?: string;
  value?: string;
  checked?: boolean;
  icon?: IconName;
  trailingIcon?: IconName;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface MenuProps {
  trigger: React.ReactElement;
  items: MenuEntry[];
  side?: 'top' | 'right' | 'bottom' | 'left';
  align?: 'start' | 'center' | 'end';
  defaultOpen?: boolean;
  disabled?: boolean;
  compact?: boolean;
  sidebarMenu?: boolean;
  radioValue?: string;
  onRadioChange?: (value: string) => void;
  contentClassName?: string;
}

export function Menu({
  trigger,
  items,
  side = 'bottom',
  align = 'start',
  defaultOpen = false,
  disabled = false,
  compact = false,
  sidebarMenu = false,
  radioValue,
  onRadioChange,
  contentClassName,
}: MenuProps) {
  const hasRadios = items.some((i) => i.type === 'radio');

  const renderItemContent = (item: MenuEntry, isChecked?: boolean) => (
    <>
      <span className="ds-menu__item-left">
        {item.type === 'radio' ? (
          isChecked ? (
            <span className="ds-menu__check">
              <Icon name="check" size={14} />
            </span>
          ) : (
            <span className="ds-menu__check-spacer" />
          )
        ) : item.icon ? (
          <span className="ds-menu__icon">
            <Icon name={item.icon} size={14} />
          </span>
        ) : null}
        <span>{item.label}</span>
      </span>
      {item.trailingIcon ? (
        <span className="ds-menu__item-right" aria-hidden="true">
          <Icon name={item.trailingIcon} size={12} />
        </span>
      ) : item.shortcut ? (
        <span className="ds-menu__shortcut">{item.shortcut}</span>
      ) : null}
    </>
  );

  return (
    <div className="ds-menu" data-ds-menu="" data-disabled={disabled ? 'true' : undefined}>
      <DropdownMenu.Root defaultOpen={disabled ? false : defaultOpen}>
        <DropdownMenu.Trigger asChild disabled={disabled}>
          {trigger}
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side={side}
            align={align}
            sideOffset={4}
            collisionPadding={8}
            className={cn(
              'ds-menu__content',
              compact && 'ds-menu__content--compact',
              sidebarMenu && 'ds-menu__content--sidebar',
              contentClassName
            )}
          >
            {hasRadios ? (
              <DropdownMenu.RadioGroup value={radioValue} onValueChange={onRadioChange}>
                {items.map((item, idx) => {
                  if (item.type === 'header') {
                    return (
                      <DropdownMenu.Label key={`hdr-${idx}`} className="ds-menu__header">
                        {item.label}
                      </DropdownMenu.Label>
                    );
                  }
                  if (item.type === 'separator') {
                    return <DropdownMenu.Separator key={`sep-${idx}`} className="ds-menu__separator" />;
                  }
                  if (item.type === 'radio') {
                    const checked = radioValue ? item.value === radioValue : item.checked;
                    return (
                      <DropdownMenu.RadioItem
                        key={item.id ?? item.value ?? idx}
                        value={item.value ?? item.label ?? String(idx)}
                        disabled={item.disabled}
                        className="ds-menu__item"
                      >
                        {renderItemContent(item, checked)}
                      </DropdownMenu.RadioItem>
                    );
                  }
                  return (
                    <DropdownMenu.Item
                      key={item.id ?? item.label ?? idx}
                      disabled={item.disabled}
                      data-color={item.danger ? 'danger' : undefined}
                      className={cn('ds-menu__item', item.danger && 'ds-menu__item--danger')}
                      onSelect={item.onSelect}
                    >
                      {renderItemContent(item)}
                    </DropdownMenu.Item>
                  );
                })}
              </DropdownMenu.RadioGroup>
            ) : (
              items.map((item, idx) => {
                if (item.type === 'header') {
                  return (
                    <DropdownMenu.Label key={`hdr-${idx}`} className="ds-menu__header">
                      {item.label}
                    </DropdownMenu.Label>
                  );
                }
                if (item.type === 'separator') {
                  return <DropdownMenu.Separator key={`sep-${idx}`} className="ds-menu__separator" />;
                }
                return (
                  <DropdownMenu.Item
                    key={item.id ?? item.label ?? idx}
                    disabled={item.disabled}
                    data-color={item.danger ? 'danger' : undefined}
                    className={cn('ds-menu__item', item.danger && 'ds-menu__item--danger')}
                    onSelect={item.onSelect}
                  >
                    {renderItemContent(item)}
                  </DropdownMenu.Item>
                );
              })
            )}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
