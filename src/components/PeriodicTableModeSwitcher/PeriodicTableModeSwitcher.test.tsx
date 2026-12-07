import { fireEvent, render, screen } from '@testing-library/react';
import { PeriodicTableModeSwitcher } from './PeriodicTableModeSwitcher';
import { PeriodicTableSelectionMode } from '../MaterialsInput/utils';

describe('PeriodicTableModeSwitcher', () => {
  it('switches modes and renders formula buttons in formula mode', () => {
    const onSwitch = vi.fn();
    const onFormulaButtonClick = vi.fn();

    render(
      <PeriodicTableModeSwitcher
        mode={PeriodicTableSelectionMode.FORMULA}
        onSwitch={onSwitch}
        onFormulaButtonClick={onFormulaButtonClick}
      />
    );

    expect(screen.getByRole('button', { name: '(' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Formula' })).toHaveAttribute('aria-selected', 'true');
    const elementsTab = screen.getByRole('tab', { name: 'At Least Elements' });
    expect(elementsTab).toHaveAttribute('aria-selected', 'false');

    fireEvent.click(elementsTab);
    expect(onSwitch).toHaveBeenCalledWith(PeriodicTableSelectionMode.ELEMENTS);

    fireEvent.click(screen.getByRole('button', { name: '(' }));
    expect(onFormulaButtonClick).toHaveBeenCalledWith('(');
  });
});
