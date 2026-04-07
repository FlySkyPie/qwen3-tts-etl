# Clips to SQLite process

## Goal

This module used to do ETL process of:

- Extract: Mozilla Common Voice dataset (`cv-corpus-25.0-2026-03-09/zh_TW`)
- Transform: `.tsv` + `.mp3` → RDBMS
- Load: SQLite database (`sqlite.db`)

So that we can:

- Create person ("client" in original dataset) entity.
- Able to located clips (audio files) from certain person in following process.

## Preparation

Those files are not tracked by Git, you need to setup first before run time script.

```
data/
├── clips/*.mp3
├── validated_sentences.tsv
├── unvalidated_sentences.tsv
├── other.tsv
├── validated.tsv
└── invalidated.tsv
```

## Usage

```shell
pnpm install
pnpm run migrate
pnpm run transform
```
