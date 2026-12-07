import clsx from 'clsx';
import type { RefObject } from 'react';
import { AnchoredPopover } from '../../../internal/AnchoredPopover';
export interface InputHelpItem {
  label?: string | null;
  examples?: string[] | null;
}

interface Props {
  anchorRef: RefObject<HTMLElement | null>;
  items: InputHelpItem[];
  show?: boolean;
  onOpenChange?: (open: boolean) => void;
  onChange?: (value: string) => void;
}

export const InputHelp = ({ anchorRef, items, show, onOpenChange, onChange }: Props) => {
  if (!show) {
    return null;
  }

  return (
    <AnchoredPopover
      anchorRef={anchorRef}
      open={Boolean(show)}
      onOpenChange={onOpenChange}
      className={clsx('ms-box ms-input-help-menu')}
      matchAnchorWidth
    >
      <div className="ms-input-help-list" data-testid="materials-input-help-menu">
        {items.map((item, index) => (
          <div
            key={`help-item-${index}`}
            className={item.examples ? 'ms-input-help-row' : 'ms-input-help-heading'}
          >
            {item.examples ? (
              <>
                {item.label ? <strong className="ms-input-help-row-label">{item.label}</strong> : null}
                <div className="ms-tags">
                  {item.examples.map((example, exampleIndex) => (
                    <button
                      key={`help-example-${index}-${exampleIndex}`}
                      type="button"
                      className="ms-tag ms-is-medium"
                      onMouseDown={(event) => {
                        event.preventDefault();
                        onChange?.(example);
                      }}
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </>
            ) : item.label ? (
              <div className="ms-is-size-7">{item.label}</div>
            ) : null}
          </div>
        ))}
      </div>
    </AnchoredPopover>
  );
};
