from typing import List, Literal
from tqdm import tqdm
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
from sklearn.manifold import Isomap
from umap import UMAP
from matplotlib.lines import Line2D
import json
import matplotlib.pyplot as plt
import matplotlib.colors as mcolors
import numpy as np
from colorsys import rgb_to_hls, hls_to_rgb
from app.services.show_cumulative_variance import show_cumulative_variance
from app.services.graceful_killer import GracefulKiller
from app.storage.vector import vector_db
from app.storage.data import sqlite_db

if __name__ == "__main__":
    killer = GracefulKiller()

    samples = vector_db.query(
        "SELECT * FROM clip WHERE validation=1 ORDER BY RANDOM() LIMIT 1000"
    )

    data: List[List[float]] = []

    for clip in tqdm(samples):
        vector_str = clip["vector"]
        if vector_str is None:
            print(f"Warning: Skipping clip with None vector: {clip}")
            continue

        person = sqlite_db["person"].find_one(id=clip["person_id"])
        data.append(json.loads(vector_str))

    show_cumulative_variance(data)

    vector_db.close()
    sqlite_db.close()
