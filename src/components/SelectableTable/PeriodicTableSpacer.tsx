import clsx from 'clsx';
import { memo } from 'react';
import { categoryToClassName, getElementDetail } from './selection-state';
import { DEFAULT_ELEMENT_MAP } from './view-model';
import { useDetailedElement } from './PeriodicSelectionContext';

interface PeriodicTableSpacerProps {
  plugin?: JSX.Element;
  disabled?: boolean;
  showDetailCard?: boolean;
  elementNames?: Record<string, string>;
}

function PeriodicTableSpacerImpl({
  plugin,
  disabled = false,
  showDetailCard = true,
  elementNames,
}: PeriodicTableSpacerProps) {
  const detailedElementSymbol = useDetailedElement();
  const detailedElement = showDetailCard ? getElementDetail(detailedElementSymbol, DEFAULT_ELEMENT_MAP) : null;
  const resolvedName = detailedElement
    ? elementNames?.[detailedElement.symbol] ?? detailedElement.name
    : undefined;

  return (
    <>
      {disabled || !plugin ? <div className="ms-first-span" /> : plugin}
      {showDetailCard ? (
        <div className="ms-element-description ms-selectable-table-detail" aria-live="polite">
          {detailedElement ? (
            <div
              className={clsx(
                'ms-mat-element ms-detailed',
                categoryToClassName(detailedElement.category ?? detailedElement.category_2, detailedElement.symbol),
                {
                  'ms-mat-group': detailedElement.hasGroup,
                }
              )}
            >
              <div className="ms-main-panel">
                <div className="ms-mat-number">{detailedElement.number}</div>
                <div className="ms-mat-symbol">{detailedElement.symbol}</div>
                <div className="ms-mat-name">{resolvedName}</div>
              </div>
              <div className="ms-mat-side-panel">
                <div className="ms-mat-weight">{detailedElement.atomic_mass.toFixed(3)}</div>
                {detailedElement.shells && !detailedElement.hasGroup ? (
                  <div className="ms-mat-shells">{detailedElement.shells.join(' ')}</div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="ms-separator-span" />
      <div className="ms-first-lower-span" />
      <div className="ms-second-lower-span" />
    </>
  );
}

export const PeriodicTableSpacer = memo(PeriodicTableSpacerImpl);
