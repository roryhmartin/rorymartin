<h1 align="center">rorymartin.dev</h1>

<p align="center">My portfolio, told as an ink-and-bone gamebook. Built with Angular.</p>

## Running it

You need Node 24 (the version is in `.nvmrc`, so `nvm use` picks it up).

```sh
git clone git@github.com:roryhmartin/rorymartin.git
cd rorymartin
nvm use
npm install
npm start
```

Then open http://localhost:4200. The page reloads when you save a file.

| Command | What it does |
|---|---|
| `npm start` | Runs the site locally |
| `npm test` | Runs the unit tests |
| `npm run build` | Builds the site into `dist/rorymartin/browser`, prerendered as static HTML |

## Changing the content

All the words live in `src/app/data/`. Edit these, not the components:

| File | What it holds |
|---|---|
| `jobs.ts` | Past Deeds job cards, newest first |
| `tomes.ts` | Tomes of Learning (qualifications) |
| `items.ts` | Inventory skills |
| `quests.ts` | Side Quests projects (add an `href` to make a card a link) |
| `traits.ts` | Code, Craft and Grit scores on the character card |
| `facts.ts` | The six Roll for a fact facts |

The shapes of this data are in `src/app/data/models/`, one type per file, so TypeScript flags a missing or misspelt field at build time.

## How it is organised

```
src/
  app/
    pages/       home and not-found, the two routes
    sections/    the blocks of the home page (prologue, past deeds, inventory...)
    shared/      reusable components (cards, die, knight, castle, chapter heading)
    services/    dice-service, the only code that uses Math.random
    data/        the content (see above)
  styles/        global design system: tokens, base, textures, controls
public/          images and favicons, served as they are
```

## Deploying

Netlify builds every push using `netlify.toml`. Pushing to `main` updates rorymartin.dev; pull requests get a deploy preview link.

If a release goes wrong, in Netlify open **Deploys**, pick the last good deploy and click **Publish deploy**.
