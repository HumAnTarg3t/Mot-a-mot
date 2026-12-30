import { element } from '../dom';

/** A field that searches while one is typing. `onSearch` shows what it finds, and describes it. */
export function createSearch(label: string, onSearch: (query: string) => string): HTMLElement {
  const count = element('p', { role: 'status' });
  const input = element('input', {
    type: 'search',
    class: 'answer__input',
    'aria-label': label,
    placeholder: `${label}…`,
    autocomplete: 'off',
    autocapitalize: 'none',
    spellcheck: 'false',
  });
  const search = (): void => {
    count.textContent = onSearch(input.value.trim());
  };
  input.addEventListener('input', search);
  // Lets other controls search again.
  input.addEventListener('refresh', search);
  search();
  return element('div', { class: 'search' }, input, count);
}

/** Buttons of which one is pressed at a time. */
export function createChoice<Value extends string>(
  label: string,
  options: readonly (readonly [Value, string])[],
  initial: Value,
  onChoose: (value: Value) => void,
): HTMLElement {
  const group = element('div', { class: 'filter', role: 'group', 'aria-label': label });
  for (const [value, name] of options) {
    const button = element('button', { type: 'button', 'aria-pressed': String(value === initial) }, name);
    button.addEventListener('click', () => {
      for (const other of group.children) other.setAttribute('aria-pressed', String(other === button));
      onChoose(value);
    });
    group.append(button);
  }
  return group;
}
