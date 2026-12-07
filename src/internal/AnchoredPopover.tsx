import { Popover } from '@base-ui/react/popover';
import clsx from 'clsx';
import { type CSSProperties, type ReactNode, type RefObject, useLayoutEffect, useState } from 'react';

interface AnchoredPopoverProps {
  anchorRef: RefObject<HTMLElement | null>;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
  matchAnchorWidth?: boolean;
  sideOffset?: number;
}

const EMPTY_STYLE: CSSProperties = {};

export const AnchoredPopover = ({
  anchorRef,
  open,
  onOpenChange,
  className,
  contentClassName,
  children,
  matchAnchorWidth = false,
  sideOffset = 4,
}: AnchoredPopoverProps) => {
  const [contentStyle, setContentStyle] = useState<CSSProperties>(EMPTY_STYLE);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor || !matchAnchorWidth) {
      setContentStyle(EMPTY_STYLE);
      return;
    }

    const updateWidth = () => {
      setContentStyle({
        width: `${anchor.getBoundingClientRect().width}px`,
      });
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(anchor);
    return () => observer.disconnect();
  }, [anchorRef, matchAnchorWidth, open]);

  if (typeof document === 'undefined') {
    return null;
  }

  return (
    <Popover.Root modal={false} open={open} onOpenChange={onOpenChange}>
      <Popover.Portal>
        <Popover.Positioner
          align="start"
          anchor={anchorRef}
          className="ms-overlay-positioner"
          collisionPadding={8}
          side="bottom"
          sideOffset={sideOffset}
        >
          <Popover.Popup
            className={clsx('msp-root', className)}
            finalFocus={false}
            initialFocus={false}
            style={contentStyle}
          >
            <div className={clsx(contentClassName)} role="presentation">
              {children}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};
