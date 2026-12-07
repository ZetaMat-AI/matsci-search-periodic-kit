import clsx from 'clsx';
import { type KeyboardEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type MatElement } from '../../data/periodic-table/table-v2';
import {
  EMPTY_ELEMENTS,
  EMPTY_RECORD,
  getSelectableTableStateChange,
  resolveDefaultDisabledElements,
} from './selection-state';
import { formatTemplate, mergeTexts } from '../../utils/text';
import {
  useOptionalPeriodicSelectionContext,
  PeriodicSelectionProvider,
  useDetailedElement,
  useElements,
} from './PeriodicSelectionContext';
import { PeriodicTableElementButton } from './PeriodicTableElementButton';
import { PeriodicTableSpacer } from './PeriodicTableSpacer';
import {
  TableLayout,
  TableSelectionStyle,
  type SelectableTableSelectionChange,
  type SelectableTableLegacySelectionChange,
  type SelectableTableSelectionLimitPayload,
  type SelectableTableStateChange,
} from './types';
import {
  DEFAULT_POSITIONED_ELEMENTS,
  getDetailedElementDetail,
  getSelectableTableElementViewModels,
  type SelectableTableElementViewModel,
} from './view-model';

const PERIODIC_TABLE_GROUP_NUMBERS = Array.from({ length: 18 }, (_, index) => index + 1);
const PERIODIC_TABLE_PERIOD_NUMBERS = Array.from({ length: 7 }, (_, index) => index + 1);

function findVerticalNeighbor(
  visibleElements: SelectableTableElementViewModel[],
  current: SelectableTableElementViewModel,
  direction: 'up' | 'down'
): SelectableTableElementViewModel | null {
  const candidates = visibleElements.filter((item) =>
    direction === 'down' ? item.ypos > current.ypos : item.ypos < current.ypos
  );
  const targetPool = candidates.length > 0 ? candidates : visibleElements;
  const targetRow =
    direction === 'down'
      ? Math.min(...targetPool.map((item) => item.ypos))
      : Math.max(...targetPool.map((item) => item.ypos));

  const rowItems = targetPool.filter((item) => item.ypos === targetRow);
  if (rowItems.length === 0) {
    return null;
  }

  return rowItems.reduce((closest, candidate) => {
    const closestDistance = Math.abs(closest.xpos - current.xpos);
    const candidateDistance = Math.abs(candidate.xpos - current.xpos);
    return candidateDistance < closestDistance ? candidate : closest;
  });
}

function SelectableTableDetailObserver({
  onDetailedElementChange,
}: Pick<SelectableTableProps, 'onDetailedElementChange'>) {
  const detailedElementSymbol = useDetailedElement();
  const detailedElement = useMemo(() => getDetailedElementDetail(detailedElementSymbol), [detailedElementSymbol]);

  useEffect(() => {
    onDetailedElementChange?.(detailedElementSymbol, detailedElement);
  }, [detailedElement, detailedElementSymbol, onDetailedElementChange]);

  return null;
}

function SelectableTableStateObserver({
  onTableStateChange,
}: Pick<SelectableTableProps, 'onTableStateChange'>) {
  const context = useOptionalPeriodicSelectionContext();
  const detailedElementSymbol = useDetailedElement();
  const tableStateChange = useMemo(
    () =>
      context
        ? getSelectableTableStateChange({
            enabledRecord: context.enabledRecord,
            effectiveDisabledRecord: context.effectiveDisabledRecord,
            hiddenRecord: context.hiddenRecord,
            detailedElementSymbol,
            forwardOuterChange: context.forwardOuterChange,
            lastAction: context.lastAction,
          })
        : null,
    [context, detailedElementSymbol]
  );

  useEffect(() => {
    if (!tableStateChange) {
      return;
    }

    onTableStateChange?.(tableStateChange);
  }, [onTableStateChange, tableStateChange]);

  return null;
}

function getLayoutClass(forceTableLayout: TableLayout) {
  if (forceTableLayout === TableLayout.MINI) {
    return 'ms-small';
  }
  if (forceTableLayout === TableLayout.COMPACT) {
    return 'ms-compact';
  }
  if (forceTableLayout === TableLayout.MAP) {
    return 'ms-map';
  }
  return 'ms-spaced';
}

export interface SelectableTableProps {
  className?: string;
  enabledElements?: string[];
  disabledElements?: string[];
  hiddenElements?: string[];
  /**
   * Elements unavailable by default. Pass `[]` or `null` to enable all 118 elements.
   */
  defaultDisabledElements?: string[] | Record<string, boolean> | null;
  maxElementSelectable: number;
  onStateChange?: (
    state: SelectableTableSelectionChange | SelectableTableLegacySelectionChange
  ) => void;
  onTableStateChange?: (state: SelectableTableStateChange) => void;
  /**
   * Fired when the user clicks an unselected element while `maxElementSelectable` (> 1) is already reached.
   */
  onSelectionLimitReached?: (payload: SelectableTableSelectionLimitPayload) => void;
  plugin?: JSX.Element;
  disabled?: boolean;
  forwardOuterChange?: boolean;
  selectionStyle?: TableSelectionStyle;
  forceTableLayout?: TableLayout;
  detailedElement?: string | null;
  onDetailedElementChange?: (element: string | null, detail: MatElement | null) => void;
  children?: React.ReactNode;
  /** @deprecated Prefer `texts.unavailableElementTitle`. */
  unavailableElementTitle?: string;
  texts?: Partial<SelectableTableTexts>;
  /**
   * Optional localized element name map keyed by element symbol (e.g. `PERIODIC_TABLE_ZH_NAMES`).
   * Applied to element tiles (when `showElementName` is true), the detail card, and `aria-label`.
   */
  elementNames?: Record<string, string>;
  /** Render the element name inside each tile (defaults to `false`). */
  showElementName?: boolean;
  /** Render the atomic number inside each tile (defaults to `true`). */
  showAtomicNumber?: boolean;
  /** Render the hover/focus element detail card in the upper-left gap (defaults to `true`). */
  showDetailCard?: boolean;
  /** Enable container-query responsive sizing so the 18-column table fits any container width. */
  responsive?: boolean;
  /** Optional built-in color theme (`'light'` or `'dark'`). */
  theme?: 'light' | 'dark';
  /**
   * Renders periodic-table reference axes. `true` enables both axes; use an
   * object when only the group (top) or period (left) axis is needed.
   */
  showAxes?: boolean | SelectableTableAxes;
}

export interface SelectableTableAxes {
  top?: boolean;
  left?: boolean;
}

export interface SelectableTableTexts {
  unavailableElementTitle: string;
  selectionLimitReachedTitle: string;
  tableAriaLabel: string;
}

const DEFAULT_TEXTS: SelectableTableTexts = {
  unavailableElementTitle: 'Unavailable in current table',
  selectionLimitReachedTitle: 'Maximum of {max} elements selected',
  tableAriaLabel: 'Periodic table',
};

function resolveAxisVisibility(showAxes: SelectableTableProps['showAxes']) {
  if (showAxes === true) {
    return { top: true, left: true };
  }

  if (!showAxes) {
    return { top: false, left: false };
  }

  return { top: showAxes.top === true, left: showAxes.left === true };
}

function PeriodicTableAxis({ position }: { position: 'top' | 'left' }) {
  const values = position === 'top' ? PERIODIC_TABLE_GROUP_NUMBERS : PERIODIC_TABLE_PERIOD_NUMBERS;
  const totalSlots = position === 'left' ? 10 : values.length;

  return (
    <div
      aria-hidden="true"
      className={`ms-periodic-table-axis ms-periodic-table-axis--${position}`}
      data-slot="periodic-table-axis"
      data-testid={`periodic-table-axis-${position}`}
    >
      {Array.from({ length: totalSlots }, (_, index) => (
        <span className="ms-periodic-table-axis__tick" key={index}>
          {values[index] ?? ''}
        </span>
      ))}
    </div>
  );
}

function SelectableTableView({
  className,
  defaultDisabledElements,
  maxElementSelectable,
  plugin,
  disabled = false,
  forceTableLayout = TableLayout.FULL,
  onDetailedElementChange,
  onStateChange,
  onTableStateChange,
  forwardOuterChange = true,
  children,
  unavailableElementTitle,
  texts,
  elementNames,
  showElementName = false,
  showAtomicNumber = true,
  showDetailCard = true,
  responsive = false,
  theme,
  showAxes,
}: Omit<
  SelectableTableProps,
  | 'enabledElements'
  | 'disabledElements'
  | 'hiddenElements'
  | 'detailedElement'
  | 'onSelectionLimitReached'
>) {
  const resolvedTexts = mergeTexts(DEFAULT_TEXTS, texts);
  const resolvedUnavailableElementTitle = unavailableElementTitle ?? resolvedTexts.unavailableElementTitle;
  const resolvedLimitReachedTitle = useMemo(
    () => formatTemplate(resolvedTexts.selectionLimitReachedTitle, { max: maxElementSelectable }),
    [maxElementSelectable, resolvedTexts.selectionLimitReachedTitle]
  );
  const context = useOptionalPeriodicSelectionContext();
  const gridRef = useRef<HTMLDivElement>(null);
  const forwardOuterChangeRef = useRef(context?.forwardOuterChange ?? true);

  useEffect(() => {
    if (!context) {
      return;
    }
    if (context.forwardOuterChange === false) {
      forwardOuterChangeRef.current = false;
    }
  }, [context?.forwardOuterChange]);

  const handleElementsChange = useCallback(
    (state: { enabledElements: string[]; disabledElements: string[] }) => {
      const wasForward = forwardOuterChangeRef.current;
      const isForward = context?.forwardOuterChange ?? true;
      forwardOuterChangeRef.current = isForward;

      if (!wasForward && isForward && context?.changeOrigin === 'action') {
        onStateChange?.(state.enabledElements);
        return;
      }

      onStateChange?.({
        enabledElements: state.enabledElements,
        disabledElements: state.disabledElements,
      });
    },
    [context?.changeOrigin, context?.forwardOuterChange, onStateChange]
  );

  const {
    enabledElements: enabledRecord,
    disabledElements: effectiveDisabledRecord,
    hiddenElements: hiddenRecord,
    lastAction,
    actions,
  } = useElements(maxElementSelectable, onStateChange ? handleElementsChange : undefined);

  const explicitDefaultDisabledRecord = useMemo(
    () =>
      defaultDisabledElements !== undefined
        ? resolveDefaultDisabledElements(defaultDisabledElements)
        : undefined,
    [defaultDisabledElements]
  );

  const effectiveDefaultDisabledRecord =
    explicitDefaultDisabledRecord ?? context?.defaultDisabledRecord;

  const elementViewModels = useMemo(
    () =>
      getSelectableTableElementViewModels({
        positionedElements: DEFAULT_POSITIONED_ELEMENTS,
        enabledRecord,
        effectiveDisabledRecord,
        explicitDisabledRecord: context?.disabledRecord ?? EMPTY_RECORD,
        defaultDisabledRecord: effectiveDefaultDisabledRecord,
        hiddenRecord,
        disabled,
      }),
    [
      context?.disabledRecord,
      disabled,
      effectiveDefaultDisabledRecord,
      effectiveDisabledRecord,
      enabledRecord,
      hiddenRecord,
    ]
  );

  const visibleElements = useMemo(
    () => elementViewModels.filter((item) => !item.hidden),
    [elementViewModels]
  );

  const [focusedSymbol, setFocusedSymbol] = useState<string | null>(null);

  const activeFocusableSymbol = useMemo(() => {
    if (focusedSymbol && visibleElements.some((item) => item.symbol === focusedSymbol)) {
      return focusedSymbol;
    }
    return visibleElements[0]?.symbol ?? null;
  }, [focusedSymbol, visibleElements]);

  const handleFocusElement = useCallback((symbol: string) => {
    setFocusedSymbol(symbol);
  }, []);

  const handleGridKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement | null;
      const currentSymbol = target?.getAttribute('data-element-symbol');
      if (!currentSymbol || !target?.matches('button.ms-mat-element')) {
        return;
      }

      if (visibleElements.length === 0) {
        return;
      }

      const currentIndex = visibleElements.findIndex((item) => item.symbol === currentSymbol);
      if (currentIndex === -1) {
        return;
      }

      const current = visibleElements[currentIndex];
      let nextTarget: SelectableTableElementViewModel | null = null;

      switch (event.key) {
        case 'ArrowRight':
          nextTarget = visibleElements[(currentIndex + 1) % visibleElements.length];
          break;
        case 'ArrowLeft':
          nextTarget = visibleElements[(currentIndex - 1 + visibleElements.length) % visibleElements.length];
          break;
        case 'ArrowDown':
          nextTarget = findVerticalNeighbor(visibleElements, current, 'down');
          break;
        case 'ArrowUp':
          nextTarget = findVerticalNeighbor(visibleElements, current, 'up');
          break;
        case 'Home': {
          if (event.ctrlKey || event.metaKey) {
            nextTarget = visibleElements[0];
          } else {
            nextTarget = visibleElements.find((item) => item.ypos === current.ypos) ?? visibleElements[0];
          }
          break;
        }
        case 'End': {
          if (event.ctrlKey || event.metaKey) {
            nextTarget = visibleElements[visibleElements.length - 1];
          } else {
            const rowItems = visibleElements.filter((item) => item.ypos === current.ypos);
            nextTarget = rowItems[rowItems.length - 1] ?? visibleElements[visibleElements.length - 1];
          }
          break;
        }
        default:
          return;
      }

      if (!nextTarget || nextTarget.symbol === currentSymbol) {
        return;
      }

      event.preventDefault();
      setFocusedSymbol(nextTarget.symbol);
      const nextButton = gridRef.current?.querySelector<HTMLButtonElement>(
        `button[data-element-symbol="${nextTarget.symbol}"]`
      );
      nextButton?.focus();
    },
    [visibleElements]
  );

  const layoutClass = getLayoutClass(forceTableLayout);
  const axes = resolveAxisVisibility(showAxes);

  useEffect(() => {
    actions.setForwardChange(forwardOuterChange);
  }, [actions, forwardOuterChange]);

  return (
    <div
      className={clsx('ms-selectable-table', 'msp-root', className, {
        'ms-selectable-table-mini': forceTableLayout === TableLayout.MINI,
        'ms-selectable-table--responsive': responsive,
      })}
      data-slot="periodic-table"
      data-table-layout={forceTableLayout}
      data-responsive={responsive ? 'true' : undefined}
      data-theme={theme}
    >
      {onDetailedElementChange ? (
        <SelectableTableDetailObserver onDetailedElementChange={onDetailedElementChange} />
      ) : null}
      {onTableStateChange ? (
        <SelectableTableStateObserver onTableStateChange={onTableStateChange} />
      ) : null}
      <div
        className={clsx('ms-selectable-table__frame', {
          'ms-selectable-table__frame--with-top-axis': axes.top,
          'ms-selectable-table__frame--with-left-axis': axes.left,
        })}
        data-slot="periodic-table-frame"
      >
        {axes.top ? <PeriodicTableAxis position="top" /> : null}
        {axes.left ? <PeriodicTableAxis position="left" /> : null}
        <div
          ref={gridRef}
          role="group"
          aria-label={resolvedTexts.tableAriaLabel}
          className={clsx('ms-table-container', layoutClass)}
          data-slot="periodic-grid"
          onKeyDown={handleGridKeyDown}
          onMouseLeave={() => {
            actions.setDetailedElement(null);
          }}
        >
          <PeriodicTableSpacer
            plugin={plugin}
            disabled={disabled}
            showDetailCard={showDetailCard}
            elementNames={elementNames}
          />
          {elementViewModels.map(
            ({
              symbol: element,
              xpos,
              ypos,
              detail,
              enabled,
              hidden,
              disabled: elementDisabled,
              interactionDisabled,
              defaultDisabled,
              limitDisabled,
            }) => (
              <PeriodicTableElementButton
                key={element}
                element={element}
                xpos={xpos}
                ypos={ypos}
                detail={detail}
                displayName={elementNames?.[detail?.symbol ?? element]}
                showElementName={showElementName}
                showAtomicNumber={showAtomicNumber}
                enabled={enabled}
                disabled={elementDisabled}
                hidden={hidden}
                interactionDisabled={interactionDisabled}
                defaultDisabled={defaultDisabled}
                limitDisabled={limitDisabled}
                isFocusable={activeFocusableSymbol === element}
                unavailableTitle={resolvedUnavailableElementTitle}
                limitReachedTitle={resolvedLimitReachedTitle}
                lastActionType={lastAction?.element === element ? lastAction.type : undefined}
                onToggle={actions.toggleEnabledElement}
                onHoverDetail={actions.setDetailedElement}
                onFocusElement={handleFocusElement}
              />
            )
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

export function SelectableTable({
  className,
  enabledElements = EMPTY_ELEMENTS,
  disabledElements = EMPTY_ELEMENTS,
  hiddenElements = EMPTY_ELEMENTS,
  defaultDisabledElements,
  maxElementSelectable,
  onStateChange,
  onTableStateChange,
  onSelectionLimitReached,
  plugin,
  disabled = false,
  forwardOuterChange = true,
  selectionStyle = TableSelectionStyle.SELECT,
  forceTableLayout = TableLayout.FULL,
  detailedElement,
  onDetailedElementChange,
  children,
  unavailableElementTitle,
  texts,
  elementNames,
  showElementName,
  showAtomicNumber,
  showDetailCard,
  responsive,
  theme,
  showAxes,
}: SelectableTableProps) {
  const externalContext = useOptionalPeriodicSelectionContext();
  const tableView = (
    <SelectableTableView
      className={className}
      defaultDisabledElements={defaultDisabledElements}
      maxElementSelectable={maxElementSelectable}
      plugin={plugin}
      disabled={disabled}
      selectionStyle={selectionStyle}
      forceTableLayout={forceTableLayout}
      onStateChange={onStateChange}
      onTableStateChange={onTableStateChange}
      forwardOuterChange={forwardOuterChange}
      onDetailedElementChange={onDetailedElementChange}
      unavailableElementTitle={unavailableElementTitle}
      texts={texts}
      elementNames={elementNames}
      showElementName={showElementName}
      showAtomicNumber={showAtomicNumber}
      showDetailCard={showDetailCard}
      responsive={responsive}
      theme={theme}
      showAxes={showAxes}
    >
      {children}
    </SelectableTableView>
  );

  if (externalContext) {
    return tableView;
  }

  return (
    <PeriodicSelectionProvider
      enabledElements={enabledElements}
      disabledElements={disabledElements}
      hiddenElements={hiddenElements}
      defaultDisabledElements={defaultDisabledElements}
      detailedElement={detailedElement}
      forwardOuterChange={forwardOuterChange}
      maxElementSelectable={maxElementSelectable}
      selectionStyle={selectionStyle}
      onSelectionLimitReached={onSelectionLimitReached}
    >
      {tableView}
    </PeriodicSelectionProvider>
  );
}
