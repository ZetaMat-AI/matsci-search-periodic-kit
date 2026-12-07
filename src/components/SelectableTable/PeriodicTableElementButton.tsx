import clsx from 'clsx';
import { memo, useMemo } from 'react';
import type { MatElement } from '../../data/periodic-table/table-v2';
import { categoryToClassName } from './selection-state';
import type { SelectableTableLastAction } from './types';

interface PeriodicTableElementButtonProps {
  element: string;
  xpos: number;
  ypos: number;
  detail: MatElement | null;
  displayName?: string;
  showElementName?: boolean;
  showAtomicNumber?: boolean;
  enabled: boolean;
  disabled: boolean;
  hidden: boolean;
  interactionDisabled: boolean;
  defaultDisabled: boolean;
  limitDisabled?: boolean;
  isFocusable?: boolean;
  unavailableTitle?: string;
  limitReachedTitle?: string;
  lastActionType?: SelectableTableLastAction['type'];
  onToggle: (element: string) => void;
  onHoverDetail: (element: string | null) => void;
  onFocusElement?: (element: string) => void;
}

function PeriodicTableElementButtonImpl({
  element,
  xpos,
  ypos,
  detail,
  displayName,
  showElementName = false,
  showAtomicNumber = true,
  enabled,
  disabled,
  hidden,
  interactionDisabled,
  defaultDisabled,
  limitDisabled = false,
  isFocusable = true,
  unavailableTitle = 'Unavailable in current table',
  limitReachedTitle,
  lastActionType,
  onToggle,
  onHoverDetail,
  onFocusElement,
}: PeriodicTableElementButtonProps) {
  const symbol = detail?.symbol ?? element;
  const resolvedName = displayName ?? detail?.name;
  const dataGroup = !detail?.hasGroup && typeof detail?.xpos === 'number' ? String(detail.xpos) : undefined;
  const positionStyle = useMemo(
    () => ({
      gridColumn: `${xpos}`,
      gridRow: `${ypos}`,
    }),
    [xpos, ypos]
  );

  if (hidden) {
    return (
      <div
        className={clsx('ms-mat-element', 'ms-hidden', {
          [categoryToClassName(detail?.category ?? detail?.category_2, element)]: true,
          'ms-mat-group': !!detail?.hasGroup,
        })}
        data-element-group={dataGroup}
        data-element-symbol={symbol}
        style={positionStyle}
        aria-hidden="true"
      />
    );
  }

  const ariaLabel = detail
    ? [detail.number, symbol, resolvedName].filter(Boolean).join(' ')
    : symbol;

  const title = defaultDisabled
    ? unavailableTitle
    : limitDisabled
      ? limitReachedTitle
      : undefined;

  return (
    <button
      type="button"
      tabIndex={isFocusable ? 0 : -1}
      data-testid={`periodic-element-${element}`}
      data-element-group={dataGroup}
      data-element-name={resolvedName ?? undefined}
      data-element-name-en={detail?.name ?? undefined}
      data-element-symbol={symbol}
      data-limit-disabled={limitDisabled ? 'true' : undefined}
      style={positionStyle}
      className={clsx('ms-mat-element', {
        'ms-enabled': enabled,
        'ms-disabled': disabled,
        'ms-hidden': hidden,
        'ms-default-disabled': defaultDisabled,
        'ms-limit-disabled': limitDisabled,
        'ms-has-element-name': showElementName && !!resolvedName && !detail?.hasGroup,
        [categoryToClassName(detail?.category ?? detail?.category_2, element)]: true,
        'ms-mat-group': !!detail?.hasGroup,
      })}
      onClick={() => {
        if (!interactionDisabled) {
          onToggle(element);
        }
      }}
      onMouseEnter={() => {
        onHoverDetail(detail?.symbol ?? null);
      }}
      onFocus={() => {
        onFocusElement?.(element);
        onHoverDetail(detail?.symbol ?? null);
      }}
      data-last-action={lastActionType}
      aria-label={ariaLabel}
      aria-pressed={enabled}
      aria-disabled={disabled}
      title={title}
    >
      {detail ? (
        <>
          {showAtomicNumber ? <span className="ms-mat-number">{detail.number}</span> : null}
          <span className="ms-mat-symbol">{detail.symbol}</span>
          {showElementName && resolvedName && !detail.hasGroup ? (
            <span className="ms-mat-name">{resolvedName}</span>
          ) : null}
        </>
      ) : (
        <span className="ms-mat-symbol">{element}</span>
      )}
    </button>
  );
}

export const PeriodicTableElementButton = memo(PeriodicTableElementButtonImpl);
