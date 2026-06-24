# Data Brick Builder V2 Source

This is the React/Vite source for the tactile build-set version of Data Brick Builder.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Architecture

- `src/data/lessons.js` stores tables, relationships, columns, SQL parts, and lesson metadata.
- `src/components/LevelScreen.jsx` owns the lesson state and drag/drop behavior.
- `src/components/SetBuildArea.jsx` renders the five build-set shapes.
- `src/components/SqlReveal.jsx` renders the final query and plain-English explanation.

## Teaching Style

The game avoids harsh right/wrong language. It uses friendly explanations for every choice so the learner understands why a table, column, or relationship matters.
