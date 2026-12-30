import { element } from '../dom';
import { getSources, type Reference, type Source } from './index';

/** Opens in a new tab, so that one does not lose one's place in the app. */
function createLink({ title, url }: Source, label = title): HTMLElement {
  return element(
    'a',
    { href: url, target: '_blank', rel: 'noopener', 'aria-label': `${label} (opens in a new tab)` },
    label,
  );
}

/** Every source on a line of its own, folded away until one wants to check something. */
export function createSourceList(references: readonly Reference[]): HTMLElement {
  const sources = getSources(references);
  const items = sources.map((source) =>
    element('li', {}, createLink(source), element('span', {}, ` ${source.publisher}`)),
  );
  return element(
    'details',
    { class: 'sources' },
    element('summary', {}, `Sources (${sources.length})`),
    element('ul', {}, ...items),
  );
}

/** The sources on one line, for where there is little room. */
export function createSourceLine(references: readonly Reference[]): HTMLElement {
  const links = getSources(references).flatMap((source, index) => [
    index === 0 ? '' : ', ',
    createLink(source, `${source.publisher}: ${source.title}`),
  ]);
  return element('p', { class: 'source-line' }, 'Source: ', ...links);
}

const INFO_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6.4" r="1.9"/><rect x="10.3" y="10" width="3.4" height="9.4" rx="1.4"/></svg>';

/** A small round button in the corner of a sign, which shows where the word comes from. */
export function createSourceButton(references: readonly Reference[]): HTMLElement[] {
  const line = createSourceLine(references);
  line.hidden = true;
  const button = element('button', {
    type: 'button',
    class: 'info',
    'aria-label': 'Source of the word',
    'aria-expanded': 'false',
  });
  button.innerHTML = INFO_ICON;
  button.addEventListener('click', () => {
    line.hidden = !line.hidden;
    button.setAttribute('aria-expanded', String(!line.hidden));
  });
  return [button, line];
}
