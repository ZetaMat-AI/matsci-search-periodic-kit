import clsx from 'clsx';
import type { CSSProperties } from 'react';
import type { MatElement } from '../../data/periodic-table/table-v2';
import { categoryToClassName } from '../SelectableTable/selection-state';
import { DEFAULT_ELEMENT_MAP } from '../SelectableTable/view-model';

export enum DISPLAY_MODE {
  SIMPLE = 'ms-simple',
  DETAILED = 'ms-detailed',
}

export interface PeriodicElementProps {
  disabled: boolean;
  enabled: boolean;
  hidden: boolean;
  color?: string;
  element: MatElement | string;
  displayMode?: DISPLAY_MODE;
  /** Optional localized element name map keyed by symbol (e.g. `PERIODIC_TABLE_ZH_NAMES`). */
  elementNames?: Record<string, string>;
  /** Render the element name inside simple mode tiles as well. */
  showElementName?: boolean;
  /** Render atomic number inside tiles (defaults to `true`). */
  showAtomicNumber?: boolean;
  theme?: 'light' | 'dark';
  onElementClicked?: (e: MatElement) => void;
  onElementMouseOver?: (e: MatElement) => void;
  onElementMouseLeave?: (e: MatElement) => void;
}

export interface StandalonePeriodicComponentProps extends PeriodicElementProps {
  size: number;
}

export function StandalonePeriodicComponent({
  size,
  element,
  displayMode = DISPLAY_MODE.SIMPLE,
  hidden = false,
  enabled = false,
  disabled = false,
  color,
  elementNames,
  showElementName = false,
  showAtomicNumber = true,
  theme,
  onElementClicked = () => undefined,
  onElementMouseOver = () => undefined,
  onElementMouseLeave = () => undefined,
}: StandalonePeriodicComponentProps) {
  const detail = typeof element === 'string' ? DEFAULT_ELEMENT_MAP[element] : element;

  if (!detail) {
    return <div />;
  }

  const resolvedName = elementNames?.[detail.symbol] ?? detail.name;

  const cl = {
    enabled: !hidden && enabled && !disabled,
    disabled: !hidden && disabled,
    hidden,
  };

  const style = {
    width: size,
    height: size,
  } satisfies CSSProperties;

  const ariaLabel = [detail.number, detail.symbol, resolvedName].filter(Boolean).join(' ');

  return (
    <div className="ms-element-wrapper msp-root" style={style} data-theme={theme}>
      <button
        type="button"
        className={clsx(
          'ms-mat-element',
          displayMode,
          categoryToClassName(detail.category ?? detail.category_2, detail.symbol),
          {
            'ms-enabled': cl.enabled,
            'ms-disabled': cl.disabled,
            'ms-hidden': cl.hidden,
            'ms-mat-group': !!detail.hasGroup,
            'ms-has-element-name': showElementName && displayMode === DISPLAY_MODE.SIMPLE && !detail.hasGroup,
          }
        )}
        onClick={() => (!detail.hasGroup ? onElementClicked(detail) : undefined)}
        onMouseOver={() => onElementMouseOver(detail)}
        onMouseLeave={() => onElementMouseLeave(detail)}
        onFocus={() => onElementMouseOver(detail)}
        onBlur={() => onElementMouseLeave(detail)}
        style={color ? { background: color } : undefined}
        disabled={cl.disabled || cl.hidden}
        aria-label={ariaLabel}
        aria-pressed={cl.enabled}
        aria-disabled={cl.disabled}
        aria-hidden={cl.hidden}
      >
        {displayMode === DISPLAY_MODE.SIMPLE ? (
          <>
            {showAtomicNumber ? <span className="ms-mat-number">{detail.number}</span> : null}
            <span className="ms-mat-symbol">{detail.symbol}</span>
            {showElementName && resolvedName && !detail.hasGroup ? (
              <span className="ms-mat-name">{resolvedName}</span>
            ) : null}
          </>
        ) : (
          <>
            <div className="ms-main-panel">
              {showAtomicNumber ? <div className="ms-mat-number">{detail.number}</div> : null}
              <div className="ms-mat-symbol">{detail.symbol}</div>
              <div className="ms-mat-name">{resolvedName}</div>
              {!detail.hasGroup ? <div className="ms-mat-weight">{detail.atomic_mass}</div> : null}
            </div>
            {detail.shells && !detail.hasGroup ? (
              <div className="ms-mat-side-panel">
                {detail.shells.map((shell, idx) => (
                  <div key={idx}>{shell}</div>
                ))}
              </div>
            ) : null}
          </>
        )}
      </button>
    </div>
  );
}
