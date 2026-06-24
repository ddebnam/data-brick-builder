# Data Brick Builder V1

V1 is the original guided prototype. It uses clickable table bricks and supportive feedback to teach the SQL discovery path.

## What V1 Demonstrates

- Welcome screen and lesson map
- Five guided levels
- Clickable table bricks
- Friendly feedback and hints
- Local progress storage
- SQL reveal with a line-by-line explanation

## Learning Goal

The learner practices slowing down before writing SQL:

```text
Business Question -> Source Table -> Related Tables -> Columns -> Relationships -> SQL
```

## Scenario

Business request:

```text
Find all detractor calls from last month.
```

Main teaching points:

- Detractor status comes from `surveys.nps_score`.
- A detractor is an NPS score from 0 to 6.
- `surveys` is the source of truth for detractor status.
- `calls` is needed for `call_date`.
- Optional detail tables can add customer and agent names.

## Status

This folder contains the preserved static build for V1. The V2 source is available in `../../v2-source/`.
