# Voice to Vector process

## Goal

This module used to do ETL process of:

- Extract: Mozilla Common Voice dataset (stored in `sqlite.db`)
- Transform: `*.mp3` (Audio) → (Embedding) → Vector 
- Load: Milvus (Vector database)

So that we can do further processes:

- Evaluate certain Voice Embedding model.
- Study dataset features.

## Preparation

### Embedding Instance

```shell
cd dev
docker compose up
```

This would setup following server:

https://github.com/FlySkyPie/qwen3-voice-embedding-server

It would running `marksverdhei/Qwen3-Voice-Embedding-12Hz-1.7B-onnx` voice embedding model with OpenAI-compatible API.

### Data

Those files are not tracked by Git, you need to setup first before run time script.

```
data/
└── clips.db
```

## Usage

```shell
pnpm install
pnpm run start
```
