# Data Brick Builder

Data Brick Builder is a browser-based learning game that teaches SQL data discovery before query writing. It is designed for learners who understand basic SQL syntax but need practice deciding which tables, columns, and relationships answer a business question.

The teaching flow is:

```text
Business Question -> Source Table -> Related Tables -> Columns -> Relationships -> SQL
```

## Versions

### V1: Guided Click Prototype

The first version proves the learning path with selectable table bricks, guided feedback, hints, local progress, and a final SQL reveal.

- Demo files: `docs/v1/`
- Notes: `docs/v1/README.md`

### V2: Tactile Build-Set Version

The second version turns each module into a different Lego-inspired build set:

- Mission Clue Board Set
- Source Foundation Set
- Join Bridge Set
- Report Display Wall Set
- SQL Train Set

V2 adds drag-and-drop on desktop with click/tap fallback for mobile, so learners physically move pieces into the build area and connect SQL concepts visually.

- Demo files: `docs/v2/`
- Source code: `v2-source/`
- Notes: `docs/v2/README.md`

## Learning Scenario

The current scenario uses a fictional call center dataset:

- `customers`
- `calls`
- `surveys`
- `agents`

Business request:

```text
Find all detractor calls from last month.
```

The learner discovers that detractor status comes from `surveys.nps_score`, the date filter comes from `calls.call_date`, and the tables connect through shared keys like `call_id`, `customer_id`, and `agent_id`.

## Run V2 Locally

```bash
cd v2-source
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Build V2

```bash
cd v2-source
npm run build
```

## Why This Project Matters

This project focuses on the real skill behind many reporting tasks: translating a business question into a reliable data plan. Instead of rushing straight into SQL syntax, the learner practices identifying the source of truth, optional detail tables, join paths, output columns, and filters.
