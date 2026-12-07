import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  areRecordsEqual,
  createSelectableTableStoreState,
  EMPTY_ELEMENTS,
  EMPTY_RECORD,
  getClampedDisabledElements,
  resolveDefaultDisabledElements,
  toArray,
  toRecord,
} from './selection-state';
import {
  TableSelectionStyle,
  type SelectableTableLastAction,
  type SelectableTableSelectionLimitPayload,
} from './types';

type SelectionInput = string[] | Record<string, boolean>;

interface PeriodicSelectionProviderProps {
  enabledElements?: SelectionInput;
  disabledElements?: SelectionInput;
  hiddenElements?: SelectionInput;
  /**
   * Elements unavailable by default. Pass `[]` or `null` to allow all 118 elements.
   */
  defaultDisabledElements?: SelectionInput | null;
  detailedElement?: string | null;
  forwardOuterChange: boolean;
  maxElementSelectable: number;
  selectionStyle: TableSelectionStyle;
  onSelectionLimitReached?: (payload: SelectableTableSelectionLimitPayload) => void;
  children: ReactNode;
}

export interface PeriodicContextProps {
  enabledElements?: SelectionInput;
  disabledElements?: SelectionInput;
  hiddenElements?: SelectionInput;
  /**
   * Elements unavailable by default. Pass `[]` or `null` to allow all 118 elements.
   */
  defaultDisabledElements?: SelectionInput | null;
  detailedElement?: string | null;
  forwardOuterChange?: boolean;
  maxElementSelectable?: number;
  selectionStyle?: TableSelectionStyle;
  onSelectionLimitReached?: (payload: SelectableTableSelectionLimitPayload) => void;
  children: ReactNode;
}

export interface PeriodicSelectionActions {
  setForwardChange: (forwardChange: boolean) => void;
  setEnabledElements: (enabledElements: Record<string, boolean>) => void;
  setDisabledElements: (disabledElements: Record<string, boolean>) => void;
  setHiddenElements: (hiddenElements: Record<string, boolean>) => void;
  clear: () => void;
  setDetailedElement: (element: string | null) => void;
  addEnabledElement: (element: string) => void;
  addDisabledElement: (element: string) => void;
  removeEnabledElement: (element: string) => void;
  removeDisabledElement: (element: string) => void;
  toggleEnabledElement: (element: string) => void;
  toggleDisabledElement: (element: string) => void;
  setMaxSelectionLimit: (limit: number) => void;
}

interface PeriodicSelectionContextValue {
  enabledRecord: Record<string, boolean>;
  disabledRecord: Record<string, boolean>;
  defaultDisabledRecord: Record<string, boolean>;
  hiddenRecord: Record<string, boolean>;
  effectiveDisabledRecord: Record<string, boolean>;
  forwardOuterChange: boolean;
  maxElementSelectable: number;
  lastAction?: SelectableTableLastAction;
  changeOrigin: 'props' | 'action' | null;
  actions: PeriodicSelectionActions;
}

interface PeriodicSelectionDetailContextValue {
  detailedElementSymbol: string | null;
  setDetailedElement: (element: string | null) => void;
}

export const PeriodicSelectionContext = createContext<PeriodicSelectionContextValue | null>(null);
export const PeriodicSelectionActionsContext = createContext<PeriodicSelectionActions | null>(null);
export const PeriodicSelectionDetailContext = createContext<PeriodicSelectionDetailContextValue | null>(null);

const normalizeSelectionInput = (values?: SelectionInput) => {
  if (!values) {
    return EMPTY_ELEMENTS;
  }

  if (Array.isArray(values)) {
    return values;
  }

  return Object.keys(values).filter((key) => values[key]);
};

export function PeriodicSelectionProvider({
  enabledElements = EMPTY_ELEMENTS,
  disabledElements = EMPTY_ELEMENTS,
  hiddenElements = EMPTY_ELEMENTS,
  defaultDisabledElements,
  detailedElement,
  forwardOuterChange,
  maxElementSelectable,
  selectionStyle,
  onSelectionLimitReached,
  children,
}: PeriodicSelectionProviderProps) {
  const initialState = useMemo(
    () =>
      createSelectableTableStoreState({
        enabledElements: normalizeSelectionInput(enabledElements),
        disabledElements: normalizeSelectionInput(disabledElements),
        hiddenElements: normalizeSelectionInput(hiddenElements),
        detailedElement: detailedElement ?? null,
        forwardOuterChange,
      }),
    []
  );
  const [enabledRecord, setEnabledRecord] = useState<Record<string, boolean>>(initialState.enabledElements);
  const [disabledRecord, setDisabledRecord] = useState<Record<string, boolean>>(initialState.disabledElements);
  const [hiddenRecord, setHiddenRecord] = useState<Record<string, boolean>>(initialState.hiddenElements);
  const [lastAction, setLastAction] = useState<SelectableTableLastAction | undefined>();
  const [detailedElementSymbol, setDetailedElementSymbol] = useState<string | null>(initialState.detailedElement);
  const [forwardOuterChangeState, setForwardOuterChangeState] = useState(forwardOuterChange);
  const [maxSelectionLimit, setMaxSelectionLimit] = useState(maxElementSelectable);
  const [changeOrigin, setChangeOrigin] = useState<'props' | 'action' | null>(null);

  const defaultDisabledRecord = useMemo(
    () => resolveDefaultDisabledElements(defaultDisabledElements),
    [defaultDisabledElements]
  );

  // Refs keep action callbacks referentially stable so memoized cells don't re-render unnecessarily.
  const enabledRecordRef = useRef(enabledRecord);
  enabledRecordRef.current = enabledRecord;
  const disabledRecordRef = useRef(disabledRecord);
  disabledRecordRef.current = disabledRecord;
  const defaultDisabledRecordRef = useRef(defaultDisabledRecord);
  defaultDisabledRecordRef.current = defaultDisabledRecord;
  const maxSelectionLimitRef = useRef(maxSelectionLimit);
  maxSelectionLimitRef.current = maxSelectionLimit;
  const selectionStyleRef = useRef(selectionStyle);
  selectionStyleRef.current = selectionStyle;
  const onSelectionLimitReachedRef = useRef(onSelectionLimitReached);
  onSelectionLimitReachedRef.current = onSelectionLimitReached;

  useEffect(() => {
    const nextRecord = toRecord(normalizeSelectionInput(enabledElements));
    if (areRecordsEqual(enabledRecordRef.current, nextRecord)) {
      return;
    }
    enabledRecordRef.current = nextRecord;
    setChangeOrigin('props');
    setEnabledRecord(nextRecord);
  }, [enabledElements]);

  useEffect(() => {
    const nextRecord = toRecord(normalizeSelectionInput(disabledElements));
    if (areRecordsEqual(disabledRecordRef.current, nextRecord)) {
      return;
    }
    disabledRecordRef.current = nextRecord;
    setChangeOrigin('props');
    setDisabledRecord(nextRecord);
  }, [disabledElements]);

  useEffect(() => {
    const nextRecord = toRecord(normalizeSelectionInput(hiddenElements));
    setHiddenRecord((current) => {
      if (areRecordsEqual(current, nextRecord)) {
        return current;
      }
      setChangeOrigin('props');
      return nextRecord;
    });
  }, [hiddenElements]);

  useEffect(() => {
    if (detailedElement !== undefined) {
      setDetailedElementSymbol(detailedElement);
    }
  }, [detailedElement]);

  useEffect(() => {
    setForwardOuterChangeState(forwardOuterChange);
  }, [forwardOuterChange]);

  useEffect(() => {
    setMaxSelectionLimit(maxElementSelectable);
  }, [maxElementSelectable]);

  const effectiveDisabledRecord = useMemo(
    () => getClampedDisabledElements(enabledRecord, disabledRecord, maxSelectionLimit, selectionStyle),
    [disabledRecord, enabledRecord, maxSelectionLimit, selectionStyle]
  );

  useEffect(() => {
    if (!detailedElementSymbol) {
      return;
    }
    const isHidden = !!hiddenRecord[detailedElementSymbol];
    if (isHidden) {
      setDetailedElementSymbol(null);
    }
  }, [detailedElementSymbol, hiddenRecord]);

  const setDetailedElement = useCallback((element: string | null) => {
    setDetailedElementSymbol(element);
  }, []);

  const toggleElement = useCallback((element: string) => {
    if (defaultDisabledRecordRef.current[element]) {
      return;
    }

    const activeSelectionStyle = selectionStyleRef.current;

    if (activeSelectionStyle === TableSelectionStyle.ENABLE_DISABLE) {
      const nextDisabledRecord = { ...disabledRecordRef.current };
      if (nextDisabledRecord[element]) {
        delete nextDisabledRecord[element];
      } else {
        nextDisabledRecord[element] = true;
      }
      disabledRecordRef.current = nextDisabledRecord;
      setChangeOrigin('action');
      setDisabledRecord(nextDisabledRecord);
      return;
    }

    const currentEnabled = enabledRecordRef.current;
    const enabled = !!currentEnabled[element];
    const explicitlyDisabled = !!disabledRecordRef.current[element];
    const limit = maxSelectionLimitRef.current;
    const enabledList = toArray(currentEnabled);
    const atSelectionLimit = enabledList.length >= limit;

    if (explicitlyDisabled) {
      return;
    }

    if (!enabled && activeSelectionStyle === TableSelectionStyle.SELECT && limit > 1 && atSelectionLimit) {
      onSelectionLimitReachedRef.current?.({
        element,
        maxElementSelectable: limit,
        enabledElements: enabledList,
      });
      return;
    }

    const nextEnabledRecord = { ...currentEnabled };
    const nextLastAction: SelectableTableLastAction = enabled
      ? { type: 'deselect', element }
      : { type: 'select', element };

    if (enabled) {
      delete nextEnabledRecord[element];
    } else if (activeSelectionStyle === TableSelectionStyle.SELECT && limit === 1 && atSelectionLimit) {
      Object.keys(nextEnabledRecord).forEach((selectedElement) => {
        delete nextEnabledRecord[selectedElement];
      });
      nextEnabledRecord[element] = true;
    } else if (activeSelectionStyle === TableSelectionStyle.MULTI_INPUTS_SELECT) {
      // Legacy store exposed slot bookkeeping hooks, but no real consumer wired them.
      // Keep the effective user-facing behavior: one active element at a time.
      Object.keys(nextEnabledRecord).forEach((selectedElement) => {
        delete nextEnabledRecord[selectedElement];
      });
      nextEnabledRecord[element] = true;
    } else {
      nextEnabledRecord[element] = true;
    }

    enabledRecordRef.current = nextEnabledRecord;
    setChangeOrigin('action');
    setForwardOuterChangeState(true);
    setLastAction(nextLastAction);
    setEnabledRecord(nextEnabledRecord);
  }, []);

  const actions = useMemo<PeriodicSelectionActions>(
    () => ({
      setForwardChange: (forwardChange) => {
        setForwardOuterChangeState(forwardChange);
      },
      setEnabledElements: (nextEnabledElements) => {
        const next = { ...nextEnabledElements };
        enabledRecordRef.current = next;
        setChangeOrigin('action');
        setLastAction(undefined);
        setEnabledRecord(next);
      },
      setDisabledElements: (nextDisabledElements) => {
        const next = { ...nextDisabledElements };
        disabledRecordRef.current = next;
        setChangeOrigin('action');
        setDisabledRecord(next);
      },
      setHiddenElements: (nextHiddenElements) => {
        setChangeOrigin('action');
        setHiddenRecord({ ...nextHiddenElements });
      },
      clear: () => {
        enabledRecordRef.current = EMPTY_RECORD;
        disabledRecordRef.current = EMPTY_RECORD;
        setChangeOrigin('action');
        setEnabledRecord(EMPTY_RECORD);
        setDisabledRecord(EMPTY_RECORD);
        setHiddenRecord(EMPTY_RECORD);
        setDetailedElementSymbol(null);
        setForwardOuterChangeState(true);
        setLastAction(undefined);
      },
      setDetailedElement,
      addEnabledElement: (element) => {
        const next = { ...enabledRecordRef.current, [element]: true };
        enabledRecordRef.current = next;
        setChangeOrigin('action');
        setLastAction(undefined);
        setEnabledRecord(next);
      },
      addDisabledElement: (element) => {
        const next = { ...disabledRecordRef.current, [element]: true };
        disabledRecordRef.current = next;
        setChangeOrigin('action');
        setDisabledRecord(next);
      },
      removeEnabledElement: (element) => {
        const next = { ...enabledRecordRef.current };
        delete next[element];
        enabledRecordRef.current = next;
        setChangeOrigin('action');
        setLastAction(undefined);
        setEnabledRecord(next);
      },
      removeDisabledElement: (element) => {
        const next = { ...disabledRecordRef.current };
        delete next[element];
        disabledRecordRef.current = next;
        setChangeOrigin('action');
        setDisabledRecord(next);
      },
      toggleEnabledElement: toggleElement,
      toggleDisabledElement: (element) => {
        const next = { ...disabledRecordRef.current };
        if (next[element]) {
          delete next[element];
        } else {
          next[element] = true;
        }
        disabledRecordRef.current = next;
        setChangeOrigin('action');
        setForwardOuterChangeState(selectionStyleRef.current === TableSelectionStyle.ENABLE_DISABLE);
        setDisabledRecord(next);
      },
      setMaxSelectionLimit: (limit) => {
        maxSelectionLimitRef.current = limit;
        setMaxSelectionLimit(limit);
      },
    }),
    [setDetailedElement, toggleElement]
  );

  const value = useMemo<PeriodicSelectionContextValue>(
    () => ({
      enabledRecord,
      disabledRecord,
      defaultDisabledRecord,
      hiddenRecord,
      effectiveDisabledRecord,
      forwardOuterChange: forwardOuterChangeState,
      maxElementSelectable: maxSelectionLimit,
      lastAction,
      changeOrigin,
      actions,
    }),
    [
      actions,
      defaultDisabledRecord,
      disabledRecord,
      effectiveDisabledRecord,
      enabledRecord,
      changeOrigin,
      forwardOuterChangeState,
      hiddenRecord,
      lastAction,
      maxSelectionLimit,
    ]
  );

  const detailValue = useMemo<PeriodicSelectionDetailContextValue>(
    () => ({
      detailedElementSymbol,
      setDetailedElement,
    }),
    [detailedElementSymbol, setDetailedElement]
  );

  return (
    <PeriodicSelectionActionsContext.Provider value={actions}>
      <PeriodicSelectionContext.Provider value={value}>
        <PeriodicSelectionDetailContext.Provider value={detailValue}>{children}</PeriodicSelectionDetailContext.Provider>
      </PeriodicSelectionContext.Provider>
    </PeriodicSelectionActionsContext.Provider>
  );
}

export function PeriodicContext({
  enabledElements = EMPTY_ELEMENTS,
  disabledElements = EMPTY_ELEMENTS,
  hiddenElements = EMPTY_ELEMENTS,
  defaultDisabledElements,
  detailedElement = null,
  forwardOuterChange = true,
  maxElementSelectable = 5,
  selectionStyle = TableSelectionStyle.SELECT,
  onSelectionLimitReached,
  children,
}: PeriodicContextProps) {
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
      {children}
    </PeriodicSelectionProvider>
  );
}

export function usePeriodicSelectionActions() {
  const actions = useContext(PeriodicSelectionActionsContext);
  if (!actions) {
    throw new Error('usePeriodicSelectionActions must be used within PeriodicSelectionProvider');
  }
  return actions;
}

export function useOptionalPeriodicSelectionActions() {
  return useContext(PeriodicSelectionActionsContext);
}

export function useOptionalPeriodicSelectionContext() {
  return useContext(PeriodicSelectionContext);
}

export function usePeriodicSelectionContext() {
  const context = useOptionalPeriodicSelectionContext();
  if (!context) {
    throw new Error('usePeriodicSelectionContext must be used within PeriodicSelectionProvider');
  }
  return context;
}

export function useElements(_maxElementSelection: number = 10, onStateChange?: (state: {
  enabledElements: string[];
  disabledElements: string[];
}) => void) {
  const context = usePeriodicSelectionContext();
  const {
    enabledRecord,
    disabledRecord,
    effectiveDisabledRecord,
    hiddenRecord,
    lastAction,
    actions,
    forwardOuterChange,
    changeOrigin,
  } = context;
  const hasInitializedCallbackRef = useRef(false);

  useEffect(() => {
    actions.setMaxSelectionLimit(_maxElementSelection);
  }, [_maxElementSelection, actions]);

  useEffect(() => {
    if (!onStateChange) {
      return;
    }

    if (!hasInitializedCallbackRef.current) {
      hasInitializedCallbackRef.current = true;
      onStateChange({
        enabledElements: toArray(enabledRecord),
        disabledElements: toArray(disabledRecord),
      });
      return;
    }

    if (!forwardOuterChange || changeOrigin !== 'action') {
      return;
    }

    onStateChange({
      enabledElements: toArray(enabledRecord),
      disabledElements: toArray(disabledRecord),
    });
  }, [changeOrigin, disabledRecord, enabledRecord, forwardOuterChange, onStateChange]);

  return {
    enabledElements: enabledRecord,
    disabledElements: effectiveDisabledRecord,
    hiddenElements: hiddenRecord,
    lastAction,
    actions,
  };
}

export function useDetailedElement() {
  const context = useContext(PeriodicSelectionDetailContext);
  if (!context) {
    throw new Error('useDetailedElement must be used within PeriodicSelectionProvider');
  }
  return context.detailedElementSymbol;
}
