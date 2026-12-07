import { Menu } from '@base-ui/react/menu';
import clsx from 'clsx';
import { ChevronDownIcon, ChevronUpIcon } from '../icons/KitIcons';
import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode, useState } from 'react';

export interface DropdownProps {
  id?: string;
  setProps?: (value: any) => any;
  className?: string;
  triggerLabel?: string;
  triggerClassName?: string;
  triggerIcon?: string | ReactNode;
  arrowIcon?: ReactNode;
  items?: ReactNode[];
  isArrowless?: boolean;
  isUp?: boolean;
  isRight?: boolean;
  closeOnSelection?: boolean;
  children?: ReactNode;
}

const renderIcon = (triggerIcon?: string | ReactNode) => {
  if (!triggerIcon) {
    return null;
  }

  return typeof triggerIcon === 'string' ? <i className={triggerIcon} /> : triggerIcon;
};

export const Dropdown = ({
  id,
  className,
  triggerLabel,
  triggerClassName = 'ms-button',
  triggerIcon,
  arrowIcon,
  items = [],
  isArrowless = false,
  isUp = false,
  isRight = false,
  closeOnSelection = true,
  children,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const renderedItems = children ? Children.toArray(children) : items;

  return (
    <Menu.Root modal={false} open={open} onOpenChange={setOpen}>
      <div
        data-testid="ms-dropdown"
        id={id}
        className={clsx('ms-dropdown', className, {
          'ms-is-active': open,
          'ms-is-up': isUp,
          'ms-is-right': isRight,
        })}
      >
        <div className="ms-dropdown-trigger">
          <Menu.Trigger className={clsx(triggerClassName)}>
            {renderIcon(triggerIcon)}
            {triggerLabel ? <span>{triggerLabel}</span> : null}
            {!isArrowless ? (
              <span className="ms-icon">
                {arrowIcon ??
                  (isUp ? <ChevronUpIcon size={16} strokeWidth={2} /> : <ChevronDownIcon size={16} strokeWidth={2} />)}
              </span>
            ) : null}
          </Menu.Trigger>
        </div>
        <Menu.Portal>
          <Menu.Positioner
            align={isRight ? 'end' : 'start'}
            className="ms-dropdown-positioner"
            collisionPadding={8}
            side={isUp ? 'top' : 'bottom'}
            sideOffset={4}
          >
            <Menu.Popup className="ms-dropdown-menu msp-root" finalFocus={false}>
              <div className="ms-dropdown-content" role="presentation">
                {renderedItems.map((item, index) => {
                  if (typeof item === 'string' || typeof item === 'number') {
                    return (
                      <Menu.Item key={index} className="ms-dropdown-item" closeOnClick={closeOnSelection}>
                        {item}
                      </Menu.Item>
                    );
                  }

                  if (isValidElement(item)) {
                    const menuItem = item as ReactElement<{ className?: string }>;
                    return (
                      <Menu.Item
                        key={menuItem.key ?? index}
                        closeOnClick={closeOnSelection}
                        nativeButton={menuItem.type === 'button'}
                        render={cloneElement(menuItem, {
                          className: clsx('ms-dropdown-item', menuItem.props.className),
                        })}
                      />
                    );
                  }

                  return (
                    <Menu.Item key={index} className="ms-dropdown-item" closeOnClick={closeOnSelection}>
                      {item}
                    </Menu.Item>
                  );
                })}
              </div>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </div>
    </Menu.Root>
  );
};
