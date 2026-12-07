import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MaterialsInput, MaterialsInputType, PeriodicTableMode } from './MaterialsInput';

describe('MaterialsInput', () => {
  it('restores the last valid value when input exceeds the max element limit', () => {
    render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        maxElementSelectable={2}
      />
    );

    const input = screen.getByTestId('materials-input-search-input');
    fireEvent.change(input, { target: { value: 'Li-Fe-Co' } });

    expect(input).toHaveValue('Li-Fe');
  });

  it('preserves wildcard segments when converting back to chemical system mode', async () => {
    const user = userEvent.setup();
    render(
      <MaterialsInput
        value="Li,Fe,*,*"
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM, MaterialsInputType.ELEMENTS]}
        showTypeDropdown
        showSubmitButton
      />
    );

    await user.click(screen.getByRole('button', { name: 'At least' }));
    await user.click(await screen.findByText('Only'));

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Li-Fe-*-*');
  });

  it('hides the periodic table after submit to match legacy behavior', () => {
    const handleSubmit = vi.fn();

    render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.TOGGLE}
        onSubmit={handleSubmit}
      />
    );

    const periodicTable = screen.getByTestId('materials-input-periodic-table');
    expect(periodicTable).toHaveAttribute('aria-hidden', 'false');

    fireEvent.click(screen.getByTestId('materials-input-submit-button'));

    expect(handleSubmit).toHaveBeenCalled();
    expect(periodicTable).toHaveAttribute('aria-hidden', 'true');
  });

  it('keeps focus-mode periodic table open and refocuses input when clicking inside the table', async () => {
    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.ELEMENTS]}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.FOCUS}
      />
    );

    const input = screen.getByTestId('materials-input-search-input');
    fireEvent.focus(input);

    const periodicTable = screen.getByTestId('materials-input-periodic-table');
    const lithiumButton = screen.getByTestId('periodic-element-Li');
    expect(periodicTable).toHaveAttribute('aria-hidden', 'false');

    fireEvent.mouseDown(periodicTable);
    fireEvent.blur(input, { relatedTarget: lithiumButton });
    fireEvent.click(lithiumButton);

    expect(periodicTable).toHaveAttribute('aria-hidden', 'false');
    expect(input).toHaveValue('Li');

    await waitFor(() => {
      expect(input).toHaveFocus();
    });
  });

  it('preserves formula stoichiometry when adding an element from the periodic table', () => {
    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.FORMULA}
        allowedInputTypes={[MaterialsInputType.FORMULA]}
        showSubmitButton
      />
    );

    fireEvent.click(screen.getByTestId('periodic-element-Ti'));
    fireEvent.click(screen.getByRole('button', { name: '2' }));
    fireEvent.click(screen.getByTestId('periodic-element-O'));

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Ti2O');
  });

  it('uses help examples to populate the input with validated values', () => {
    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        helpItems={[
          { label: 'Examples' },
          { label: null, examples: ['Li-Fe'] },
        ]}
        showSubmitButton
      />
    );

    const input = screen.getByTestId('materials-input-search-input');
    fireEvent.focus(input);
    fireEvent.mouseDown(screen.getByText('Li-Fe'));

    expect(input).toHaveValue('Li-Fe');
  });

  it('keeps help and clear controls in filter mode without submit button', () => {
    render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        helpItems={[{ label: 'Examples' }, { label: null, examples: ['Li-Fe'] }]}
        showSubmitButton={false}
      />
    );

    expect(screen.getByTestId('materials-input-help-button')).toBeInTheDocument();
    expect(screen.queryByTestId('materials-input-clear')).toBeNull();

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: '' },
    });

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('');
  });

  it('submits the latest input immediately even when debounce is enabled', async () => {
    const handleChange = vi.fn();
    const handleSubmit = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        showSubmitButton
        debounce={300}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'Li-Fe' },
    });

    expect(handleChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByTestId('materials-input-submit-button'));
    expect(handleSubmit).toHaveBeenCalledWith(expect.anything(), 'Li-Fe');
    expect(handleChange).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith('Li-Fe');
    });
  });

  it('does not reset the user draft when the parent rerenders with the same controlled value', () => {
    const props = {
      value: 'SZL021-CuPd2Sn-91ebd591a32d',
      type: MaterialsInputType.MID,
      allowedInputTypes: [MaterialsInputType.MID, MaterialsInputType.ELEMENTS],
      showSubmitButton: true,
      debounce: 120,
    };
    const { rerender } = render(<MaterialsInput {...props} />);

    const input = screen.getByTestId('materials-input-search-input');
    fireEvent.change(input, {
      target: { value: 'SZL021-CuPd2Sn-91ebd591a32d-extra' },
    });

    expect(input).toHaveValue('SZL021-CuPd2Sn-91ebd591a32d-extra');

    rerender(<MaterialsInput {...props} />);

    expect(input).toHaveValue('SZL021-CuPd2Sn-91ebd591a32d-extra');
  });

  it('allows a controlled parent to accept clearing the input', async () => {
    const user = userEvent.setup();

    function ControlledHarness() {
      const [value, setValue] = useState('SZL021-CuPd2Sn-91ebd591a32d');
      return (
        <MaterialsInput
          value={value}
          type={MaterialsInputType.MID}
          allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
          showSubmitButton
          debounce={0}
          onChange={setValue}
        />
      );
    }

    render(<ControlledHarness />);

    const input = screen.getByTestId('materials-input-search-input');
    expect(input).toHaveValue('SZL021-CuPd2Sn-91ebd591a32d');

    await user.clear(input);

    expect(input).toHaveValue('');
  });

  it('does not enforce material ID prefixes inside the component', () => {
    const handleSubmit = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.MID}
        allowedInputTypes={[MaterialsInputType.MID]}
        showSubmitButton
        onSubmit={handleSubmit}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'custom-source-123' },
    });
    fireEvent.click(screen.getByTestId('materials-input-submit-button'));

    expect(handleSubmit).toHaveBeenCalledWith(expect.anything(), 'custom-source-123');
  });

  it('does not auto-detect material ID when other input types are allowed', () => {
    const handleInputTypeChange = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        onInputTypeChange={handleInputTypeChange}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'Fe' },
    });

    expect(handleInputTypeChange).not.toHaveBeenCalledWith(MaterialsInputType.MID);
    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Fe');
  });

  it('does not treat plain text as material ID unless material ID is selected', () => {
    const handleSubmit = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        onSubmit={handleSubmit}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'custom-source-123' },
    });

    expect(screen.getByTestId('materials-input-submit-button')).toBeDisabled();
    fireEvent.click(screen.getByTestId('materials-input-submit-button'));
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('auto-detects material ID only when a configured prefix matches', () => {
    const handleInputTypeChange = vi.fn();
    const handleSubmit = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        materialIdPrefixes={['custom-']}
        showSubmitButton
        onInputTypeChange={handleInputTypeChange}
        onSubmit={handleSubmit}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'custom-source-123' },
    });
    fireEvent.click(screen.getByTestId('materials-input-submit-button'));

    expect(handleInputTypeChange).toHaveBeenCalledWith(MaterialsInputType.MID);
    expect(handleSubmit).toHaveBeenCalledWith(expect.anything(), 'custom-source-123');
  });

  it('keeps material ID input permissive when material ID is explicitly selected', () => {
    const handleSubmit = vi.fn();
    const handleInputTypeChange = vi.fn();

    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.MID}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        onInputTypeChange={handleInputTypeChange}
        onSubmit={handleSubmit}
      />
    );

    fireEvent.change(screen.getByTestId('materials-input-search-input'), {
      target: { value: 'Fe' },
    });
    fireEvent.click(screen.getByTestId('materials-input-submit-button'));

    expect(handleInputTypeChange).not.toHaveBeenCalledWith(MaterialsInputType.ELEMENTS);
    expect(handleSubmit).toHaveBeenCalledWith(expect.anything(), 'Fe');
  });

  it('preserves controlled material ID values when switching to material ID type', () => {
    const { rerender } = render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
      />
    );

    rerender(
      <MaterialsInput
        value="SZL045-Ca4H16N8-e7802b2b5d91"
        type={MaterialsInputType.MID}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
      />
    );

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('SZL045-Ca4H16N8-e7802b2b5d91');
  });

  it('does not report a stale empty value when controlled material ID is hydrated after mount', async () => {
    const handleChange = vi.fn();
    const { rerender } = render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        debounce={120}
        showSubmitButton
        onChange={handleChange}
      />
    );

    rerender(
      <MaterialsInput
        value="SZL021-CuPd2Sn-91ebd591a32d"
        type={MaterialsInputType.MID}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        debounce={120}
        showSubmitButton
        onChange={handleChange}
      />
    );

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('SZL021-CuPd2Sn-91ebd591a32d');

    await new Promise((resolve) => window.setTimeout(resolve, 180));

    expect(handleChange).not.toHaveBeenCalledWith('');
    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('SZL021-CuPd2Sn-91ebd591a32d');
  });

  it('restores the periodic table after temporarily disabling it for material ID type', () => {
    const { rerender } = render(
      <MaterialsInput
        value="Ca"
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.TOGGLE}
      />
    );

    const periodicTable = screen.getByTestId('materials-input-periodic-table');
    expect(periodicTable).toHaveAttribute('aria-hidden', 'false');

    rerender(
      <MaterialsInput
        value="SZL045-Ca4H16N8-e7802b2b5d91"
        type={MaterialsInputType.MID}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.TOGGLE}
        periodicTableDisabled
      />
    );

    expect(periodicTable).toHaveAttribute('aria-hidden', 'true');

    rerender(
      <MaterialsInput
        value="Ca"
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.MID, MaterialsInputType.ELEMENTS]}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.TOGGLE}
      />
    );

    expect(periodicTable).toHaveAttribute('aria-hidden', 'false');
  });

  it('syncs selection mode formatting when the controlled input type changes', () => {
    const { rerender } = render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM, MaterialsInputType.ELEMENTS]}
        showTypeDropdown
        showSubmitButton
      />
    );

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Li-Fe');

    rerender(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM, MaterialsInputType.ELEMENTS]}
        showTypeDropdown
        showSubmitButton
      />
    );

    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Li,Fe');
  });

  it('converts values when periodic table mode switching changes the effective input type', () => {
    const handleInputTypeChange = vi.fn();

    render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[
          MaterialsInputType.CHEMICAL_SYSTEM,
          MaterialsInputType.ELEMENTS,
          MaterialsInputType.FORMULA,
        ]}
        periodicTableMode={PeriodicTableMode.TOGGLE}
        onInputTypeChange={handleInputTypeChange}
        showSubmitButton
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: 'Formula' }));
    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('LiFe');
    expect(handleInputTypeChange).toHaveBeenCalledWith(MaterialsInputType.FORMULA);

    fireEvent.click(screen.getByRole('tab', { name: 'Only Elements' }));
    expect(screen.getByTestId('materials-input-search-input')).toHaveValue('Li-Fe');
    expect(handleInputTypeChange).toHaveBeenCalledWith(MaterialsInputType.CHEMICAL_SYSTEM);
  });

  it('passes a custom periodic table toggle icon through the public API', () => {
    render(
      <MaterialsInput
        value="Li-Fe"
        type={MaterialsInputType.CHEMICAL_SYSTEM}
        allowedInputTypes={[MaterialsInputType.CHEMICAL_SYSTEM]}
        periodicTableToggleIcon={<span data-testid="custom-periodic-icon">PT</span>}
        showSubmitButton
        periodicTableMode={PeriodicTableMode.TOGGLE}
      />
    );

    expect(screen.getByTestId('custom-periodic-icon')).toBeInTheDocument();
  });

  it('keeps the selection stable when clicking an element after reaching the max selection limit', () => {
    render(
      <MaterialsInput
        value=""
        type={MaterialsInputType.ELEMENTS}
        allowedInputTypes={[MaterialsInputType.ELEMENTS]}
        showSubmitButton
        maxElementSelectable={5}
      />
    );

    const getElementsValue = () => screen.getByTestId('materials-input-search-input').getAttribute('value');

    fireEvent.click(screen.getByTestId('periodic-element-Li'));
    fireEvent.click(screen.getByTestId('periodic-element-Fe'));
    fireEvent.click(screen.getByTestId('periodic-element-Co'));
    fireEvent.click(screen.getByTestId('periodic-element-Ni'));
    fireEvent.click(screen.getByTestId('periodic-element-Cu'));

    expect(getElementsValue()).toBe('Li,Fe,Co,Ni,Cu');

    fireEvent.click(screen.getByTestId('periodic-element-He'));

    expect(getElementsValue()).toBe('Li,Fe,Co,Ni,Cu');
  });
});
