# Visualization

## Goal

This module used to do ETL process of:

- Extract: Embedding Vector and labels (stored in `sqlite.db` and `vector.db`)
- Transform: PCA and other manifold learning methods.
- Load: Visualization

So that we can do further processes:

- Observe features of Embedding space.
- Identified components from Cumulative explained variance plot.

## Preparation

### Data

Those files are not tracked by Git, you need to setup first before run time script.

```
data/
├── vector.db
└── clips.db
```

## Usage

```shell
pdm install
pdm run start
pdm run show:curve
```
