import clsx from 'clsx';
import type { ReactNode } from 'react';
import { AsteriskIcon } from '../icons/KitIcons';
import { Tooltip } from '../Tooltip';
import { PeriodicTableFormulaButtons } from '../PeriodicTableFormulaButtons';
import { PeriodicTableSelectionMode, type MaterialsInputTypeId } from '../MaterialsInput/utils';
import { mergeTexts } from '../../utils/text';

interface InputTypeSwitchItem {
  id: MaterialsInputTypeId;
  label: string;
  mode: PeriodicTableSelectionMode;
}

interface Props {
  mode: PeriodicTableSelectionMode;
  allowedModes?: PeriodicTableSelectionMode[];
  activeInputType?: MaterialsInputTypeId;
  inputTypeSwitchItems?: InputTypeSwitchItem[];
  hideWildcardButton?: boolean;
  chemicalSystemSelectHelpText?: string;
  elementsSelectHelpText?: string;
  /** @deprecated Prefer `texts.modeLabels`. */
  modeLabels?: Partial<Record<PeriodicTableSelectionMode, string>>;
  /** @deprecated Prefer `texts.wildcardTitle`. */
  wildcardTitle?: string;
  /** @deprecated Prefer `texts.wildcardTooltip`. */
  wildcardTooltip?: string;
  wildcardIcon?: ReactNode;
  texts?: Partial<PeriodicTableModeSwitcherTexts>;
  onSwitch: (mode: PeriodicTableSelectionMode) => void;
  onInputTypeSwitch?: (item: InputTypeSwitchItem) => void;
  onFormulaButtonClick: (value: string) => void;
}

export const PERIODIC_TABLE_MODE_LABELS: Record<PeriodicTableSelectionMode, string> = {
  [PeriodicTableSelectionMode.CHEMICAL_SYSTEM]: 'Only Elements',
  [PeriodicTableSelectionMode.ELEMENTS]: 'At Least Elements',
  [PeriodicTableSelectionMode.FORMULA]: 'Formula',
};

export interface PeriodicTableModeSwitcherTexts {
  modeLabels: Record<PeriodicTableSelectionMode, string>;
  wildcardTitle: string;
  wildcardTooltip: string;
}

const DEFAULT_TEXTS: PeriodicTableModeSwitcherTexts = {
  modeLabels: PERIODIC_TABLE_MODE_LABELS,
  wildcardTitle: 'Wildcard element',
  wildcardTooltip: 'Wildcard element',
};

export const PeriodicTableModeSwitcher = ({
  allowedModes = [
    PeriodicTableSelectionMode.FORMULA,
    PeriodicTableSelectionMode.ELEMENTS,
    PeriodicTableSelectionMode.CHEMICAL_SYSTEM,
  ],
  modeLabels,
  wildcardTitle,
  wildcardTooltip,
  wildcardIcon,
  texts,
  ...props
}: Props) => {
  const resolvedTexts = mergeTexts(DEFAULT_TEXTS, texts);
  const resolvedModeLabels = { ...resolvedTexts.modeLabels, ...(modeLabels ?? {}) };
  const resolvedWildcardTitle = wildcardTitle ?? resolvedTexts.wildcardTitle;
  const resolvedWildcardTooltip = wildcardTooltip ?? texts?.wildcardTooltip ?? resolvedWildcardTitle;
  const tabItems =
    props.inputTypeSwitchItems && props.inputTypeSwitchItems.length > 0
      ? props.inputTypeSwitchItems.map((item) => ({
          key: item.id,
          label: item.label,
          active: item.id === props.activeInputType,
          onClick: () => props.onInputTypeSwitch?.(item),
        }))
      : allowedModes.map((mode) => ({
          key: mode,
          label: resolvedModeLabels[mode],
          active: mode === props.mode,
          onClick: () => props.onSwitch(mode),
        }));

  return (
    <>
      <div data-testid="ms-pt-mode-switcher" className="ms-pt-mode-switcher ms-first-span">
        <div className="ms-dropdown-container">
          <div className="ms-tabs-nav ms-is-small ms-is-toggle ms-is-toggle-rounded ms-is-centered">
            <ul role="tablist">
              {tabItems.map((item) => (
                <li key={item.key} role="presentation" className={clsx({ 'ms-is-active': item.active })}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={item.active}
                    onClick={item.onClick}
                  >
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="ms-second-span ms-pt-mode-content">
        {props.mode === PeriodicTableSelectionMode.FORMULA ? (
          <PeriodicTableFormulaButtons
            onClick={props.onFormulaButtonClick}
            hideWildcardButton={props.hideWildcardButton}
            wildcardTitle={resolvedWildcardTitle}
            wildcardTooltip={resolvedWildcardTooltip}
            wildcardIcon={wildcardIcon}
          />
        ) : null}

        {props.mode === PeriodicTableSelectionMode.CHEMICAL_SYSTEM ? (
          <>
            <div className="ms-pt-spacer" />
            {!props.hideWildcardButton ? (
              <Tooltip
                place="bottom"
                trigger={
                  <button
                    type="button"
                    className="ms-pt-wildcard-button ms-mat-element ms-has-tooltip-bottom"
                    onClick={() => props.onFormulaButtonClick('-*')}
                    title={resolvedWildcardTitle}
                    aria-label={resolvedWildcardTitle}
                  >
                    <span className="ms-mat-symbol">
                      {wildcardIcon ?? <AsteriskIcon size={14} strokeWidth={2} />}
                    </span>
                  </button>
                }
              >
                {resolvedWildcardTooltip}
              </Tooltip>
            ) : null}
            <div className="ms-pt-description">
              {props.chemicalSystemSelectHelpText ? <span>{props.chemicalSystemSelectHelpText}</span> : null}
            </div>
          </>
        ) : null}

        {props.mode === PeriodicTableSelectionMode.ELEMENTS ? (
          <div className="ms-pt-description">
            {props.elementsSelectHelpText ? <span>{props.elementsSelectHelpText}</span> : null}
          </div>
        ) : null}
      </div>
    </>
  );
};
