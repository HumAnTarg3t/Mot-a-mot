# Working on Mot à Mot

Requires Node 24 or newer. With an older version, `npm install` skips a part of the build tool, and
neither the tests nor the build will start.

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Starts the app locally                       |
| `npm run dev:lan`   | Starts the app, visible on the local network |
| `npm test`          | Runs the tests                               |
| `npm run typecheck` | Checks the types                             |
| `npm run build`     | Builds a production version to `dist/`       |

With `npm run dev:lan` everyone on the network can see the page, for example on a phone. Use
`npm run dev` on networks you do not trust.

## Publishing

`.github/workflows/publish.yml` runs for every push to `main` and every pull request. It looks for
security holes in the dependencies, checks the types, runs the tests and builds the page. On `main`
the result is then published on GitHub Pages. If something fails, the page stays as it was.

## How the code is organised

| Folder            | What is in it                                                          |
| ----------------- | ---------------------------------------------------------------------- |
| `src/vocabulary/` | The words, one file for each place, and `norwegian.ts` for Norwegian   |
| `src/drawings/`   | The drawings, where `data-word` marks what one can tap                 |
| `src/quiz/`       | Quiz mode, the grading of answers, and the sentences                   |
| `src/game/`       | Game mode, with its levels in `stages/`                                |
| `src/practice/`   | Numbers, weekdays, where things are, and verb conjugation              |
| `src/verbs/`      | The verbs, and the rules that make every form                          |
| `src/menu/`       | The menu, the vocabulary list and the verb list                        |
| `src/sources/`    | The pages where one can check the grammar                              |

`src/language.ts` holds the language one is learning, French or Norwegian. The addresses in the app
are in `src/route.ts`, and the places in `src/places.ts`.

## Adding an object

1. Add the word to the right file in `src/vocabulary/`, and to `norwegian.ts`.
2. Add two sentences to the file with the same name in `src/quiz/sentences/`, and to `norwegian.ts`.
3. Draw the object in an SVG file in `src/drawings/`, inside a `<g data-word="key">`.

The type check fails if a word has no sentences, and the tests fail if it has no drawing, or the
other way round. Do not write words in the drawings: that would give the answer away in the quiz.

A new room or department is a new SVG file (480 × 320) and one line in `src/places.ts`. To make a
building on the map possible to enter, add it to `src/places.ts` and mark it with `data-place`.
Facts about real places are in `src/landmarks.ts`.

## Adding a level to the game

The levels are in `src/game/stages/french/` and `src/game/stages/norwegian/`, one file for each
language level, in the format described in `src/game/stage.ts`. `[Nous avons|On a]` accepts either.
The tests check that every sentence is about something in the drawing. Keep the `id` of a level: it
is stored in the player's browser.

What belongs to each level in French follows the
[inventory by Eaquals and CIEP](https://www.eaquals.org/resources/inventaire-des-contenus-cles-aux-niveaux-du-cecr/),
which is the reference for French in the Common European Framework.

## Adding a verb

- **French:** a line in `src/verbs/french-verbs.ts`. A regular verb only needs its translation. An
  irregular one needs the forms that cannot be worked out from the infinitive.
- **Norwegian:** a line in `src/verbs/norwegian-verbs.ts`, with the forms from Bokmålsordboka.

## How the points are given

A correct answer gives 1 point, and one that is almost right gives half a point. In the quiz that is
a wrong article, accent or hyphen in a name, or a slip in a single word of a sentence. In the
practice of numbers and verbs every letter counts, so only accents and hyphens can be a slip.

## Check what you add

Everything the app teaches should have a source.

- **French words:** [Wiktionnaire](https://fr.wiktionary.org) and [TLFi](https://www.cnrtl.fr/definition/).
- **Norwegian words and verb forms:** [Bokmålsordboka](https://ordbokene.no).
- **French sentences:** [LanguageTool](https://languagetool.org) finds many of the mistakes.
- **Grammar:** the topics are in `src/sources/french.ts` and `src/sources/norwegian.ts`.

"Hear pronunciation" uses the speech synthesis of the browser. The button is only shown when the
browser has a voice for the language, and `src/speech.ts` picks the one that is likely to sound best.
