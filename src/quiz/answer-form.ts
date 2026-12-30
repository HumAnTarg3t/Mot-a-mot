import { element } from '../dom';
import { getLanguage, getRules } from '../language';

interface AnswerFormOptions {
  /** Sentences get more space than names. */
  readonly isSentence: boolean;
  /** For screen readers. */
  readonly label: string;
  readonly placeholder: string;
  readonly value: string;
  readonly onInput: (answer: string) => void;
  readonly submitLabel: string;
  readonly onSubmit: () => void;
}

export interface AnswerForm {
  readonly form: HTMLFormElement;
  readonly input: HTMLInputElement | HTMLTextAreaElement;
}

export function createAnswerForm(options: AnswerFormOptions): AnswerForm {
  const input = createInput(options);
  input.value = options.value;
  input.addEventListener('input', () => options.onInput(input.value));

  const submit = element('button', { class: 'button' }, options.submitLabel);
  const form = element('form', { class: 'answer' }, input, submit, createLetterKeys(input));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    options.onSubmit();
  });
  // Keeps the text field active, so that the keyboard of a phone stays open.
  form.addEventListener('mousedown', (event) => {
    if (event.target instanceof HTMLButtonElement) event.preventDefault();
  });
  return { form, input };
}

/** Sentences get two lines, so that all of the answer can be seen on a phone. */
function createInput({ isSentence, label, placeholder }: AnswerFormOptions): AnswerForm['input'] {
  const attributes = {
    class: 'answer__input',
    lang: getLanguage(),
    'aria-label': label,
    placeholder,
    autocomplete: 'off',
    autocapitalize: 'none',
    autocorrect: 'off',
    spellcheck: 'false',
    enterkeyhint: 'next',
  };
  if (!isSentence) return element('input', { type: 'text', ...attributes });

  const input = element('textarea', { rows: '2', ...attributes });
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    input.form?.requestSubmit();
  });
  return input;
}

function createLetterKeys(input: AnswerForm['input']): HTMLElement {
  const { name, letters } = getRules();
  const keys = letters.map((letter) => {
    const key = element('button', { type: 'button', lang: getLanguage() }, letter);
    key.addEventListener('click', () => {
      input.setRangeText(letter, input.selectionStart ?? 0, input.selectionEnd ?? 0, 'end');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus({ preventScroll: true });
    });
    return key;
  });
  return element('div', { class: 'letters', role: 'group', 'aria-label': `${name} letters` }, ...keys);
}
