/** Numbers from 0 to 999 999 in words. The first way to write them is the one to show. */

export const LARGEST = 999_999;

// --- French ---

const FRENCH_UNITS = [
  'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze',
  'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
];
const FRENCH_TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
/** Used instead of "soixante-dix" and the like in Switzerland and Belgium. */
const SHORT_TENS: Readonly<Record<number, string>> = { 7: 'septante', 8: 'huitante', 9: 'nonante' };

/** `short` has the tens that have a short name, for example 7 and 9. */
function spellFrenchTens(n: number, isLast: boolean, short: readonly number[]): string {
  if (n < 20) return FRENCH_UNITS[n] ?? '';

  const tens = Math.floor(n / 10);
  const unit = n % 10;
  const name = short.includes(tens) ? SHORT_TENS[tens] : FRENCH_TENS[tens];
  if (name !== undefined) {
    if (unit === 0) return name;
    return unit === 1 ? `${name} et un` : `${name}-${FRENCH_UNITS[unit]}`;
  }
  if (tens === 7) return unit === 1 ? 'soixante et onze' : `soixante-${FRENCH_UNITS[n - 60]}`;
  if (n === 80) return isLast ? 'quatre-vingts' : 'quatre-vingt';
  return `quatre-vingt-${FRENCH_UNITS[n - 80]}`;
}

function spellFrenchHundreds(n: number, isLast: boolean, short: readonly number[]): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  if (hundreds === 0) return spellFrenchTens(rest, isLast, short);

  const isPlural = hundreds > 1 && rest === 0 && isLast;
  return [
    ...(hundreds > 1 ? [FRENCH_UNITS[hundreds]] : []),
    isPlural ? 'cents' : 'cent',
    ...(rest > 0 ? [spellFrenchTens(rest, isLast, short)] : []),
  ].join(' ');
}

export function spellFrench(n: number): string[] {
  const spell = (short: readonly number[]): string => {
    const thousands = Math.floor(n / 1000);
    const rest = n % 1000;
    if (thousands === 0) return spellFrenchHundreds(rest, true, short);
    return [
      ...(thousands > 1 ? [spellFrenchHundreds(thousands, false, short)] : []),
      'mille',
      ...(rest > 0 ? [spellFrenchHundreds(rest, true, short)] : []),
    ].join(' ');
  };
  const spellings = [spell([]), spell([7, 9]), spell([7, 8, 9])];
  // Since 1990 one can also put hyphens between all of the words.
  return [...new Set(spellings.flatMap((spelling) => [spelling, spelling.replaceAll(' ', '-')]))];
}

// --- Norwegian ---

const NORWEGIAN_UNITS = [
  'null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv',
  'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten',
];
const NORWEGIAN_TENS = ['', '', 'tjue', 'tretti', 'førti', 'femti', 'seksti', 'sytti', 'åtti', 'nitti'];

interface NorwegianStyle {
  readonly one: string;
  readonly seven: string;
  /** Whether to say "ett hundre", and not only "hundre". */
  readonly countsHundred: boolean;
  readonly countsThousand: boolean;
}

function spellNorwegianHundreds(n: number, style: NorwegianStyle, hasMoreBefore = false): string {
  const getUnit = (unit: number): string => {
    if (unit === 1) return style.one;
    return unit === 7 ? style.seven : (NORWEGIAN_UNITS[unit] ?? '');
  };
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const tens = Math.floor(rest / 10);
  const small = rest < 20 ? getUnit(rest) : `${NORWEGIAN_TENS[tens]}${rest % 10 === 0 ? '' : getUnit(rest % 10)}`;
  if (hundreds === 0) return hasMoreBefore ? `og ${small}` : small;

  let start = `${getUnit(hundreds)} hundre`;
  if (hundreds === 1) start = style.countsHundred ? 'ett hundre' : 'hundre';
  return rest === 0 ? start : `${start} og ${small}`;
}

function spellNorwegianWith(n: number, style: NorwegianStyle): string {
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  if (thousands === 0) return spellNorwegianHundreds(rest, style);

  let start = `${spellNorwegianHundreds(thousands, style)} tusen`;
  if (thousands === 1) start = style.countsThousand ? 'ett tusen' : 'tusen';
  return rest === 0 ? start : `${start} ${spellNorwegianHundreds(rest, style, true)}`;
}

export function spellNorwegian(n: number): string[] {
  const usual: NorwegianStyle = {
    one: 'en',
    seven: 'sju',
    // "Hundre og en", but "ett tusen ett hundre".
    countsHundred: n >= 1000,
    countsThousand: n % 1000 >= 100,
  };
  const spellings = [spellNorwegianWith(n, usual)];
  for (const seven of ['sju', 'syv']) {
    for (const one of ['en', 'én', 'ett']) {
      for (const countsHundred of [false, true]) {
        for (const countsThousand of [false, true]) {
          spellings.push(spellNorwegianWith(n, { one, seven, countsHundred, countsThousand }));
        }
      }
    }
  }
  // "Tohundre" is found as well as "to hundre".
  const joined = spellings.map((spelling) => spelling.replaceAll(/(?<=\p{L}) (?=hundre|tusen)/gu, ''));
  return [...new Set([...spellings, ...joined])];
}
