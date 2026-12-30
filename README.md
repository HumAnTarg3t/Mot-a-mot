# Mot à Mot

**Learn French or Norwegian by tapping what you see.** Walk around a neighbourhood, go into the
houses and find out what everything is called.

### [▶ Open the app](https://humantarg3t.github.io/Mot-a-mot/)

It runs in the browser. There is nothing to install and no account.

[![Test and publish](https://github.com/HumAnTarg3t/Mot-a-mot/actions/workflows/publish.yml/badge.svg)](https://github.com/HumAnTarg3t/Mot-a-mot/actions/workflows/publish.yml)

![A drawn house with four rooms. The wardrobe has been tapped, and a sign shows that it is called "l'armoire".](docs/house.jpg)

## What you can do

- **Explore** a French neighbourhood and the area around CERN, with a house, a supermarket, a café,
  a school, a climbing gym, a crag and a science centre: over 300 objects to tap.
- **Take a quiz** with 10 objects: write their names, translate sentences, or write what you hear.
- **Play the game**, with levels from A1 to C1. Every answer is corrected and explained, and every
  level is open from the start.
- **Practise** numbers, weekdays, where things are, and regular and irregular verbs.
- **Look it up** in the vocabulary list, or in the verb list with every form of more than 160 verbs.

Words, grammar and explanations have links to their sources, such as Wiktionnaire and
Bokmålsordboka, so that you can check them yourself.

Your results stay in your own browser. "Save to a file" moves them to another device.

![A drawn cat sits between two trees, and one has to finish the sentence.](docs/practice.jpg)

## Work on the code

Requires [Node](https://nodejs.org) 24 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>. The app is written in TypeScript without a framework, and built
with [Vite](https://vite.dev). [CONTRIBUTING.md](CONTRIBUTING.md) explains how the code is
organised, and how to add words, sentences, levels and verbs.

Every push to `main` is type-checked, tested and built. When everything is right, the page is
updated by itself.
