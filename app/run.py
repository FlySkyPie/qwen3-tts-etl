from typing import List
from tqdm import tqdm
import json
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt
import numpy as np

from app.services.graceful_killer import GracefulKiller
from app.storage.vector import vector_db


def randrange(n, vmin, vmax):
    """
    Helper function to make an array of random numbers having shape (n, )
    with each number distributed Uniform(vmin, vmax).
    """
    return (vmax - vmin) * np.random.rand(n) + vmin


if __name__ == "__main__":
    killer = GracefulKiller()

    table = vector_db["clip"]

    samples = vector_db.query(
        "SELECT * FROM clip WHERE validation=1 ORDER BY RANDOM() LIMIT 1000"
    )

    data: List[List[float]] = []

    for clip in tqdm(samples):
        vector_str = clip["vector"]
        if vector_str is not None:
            data.append(json.loads(vector_str))
        else:
            print(f"Warning: Skipping clip with None vector: {clip}")

    n_components = 3
    pca = PCA(n_components=n_components)
    X_pca = pca.fit_transform(data)
    y = 2048

    # TODO: Show PCA projected data into 3d plot
    
    fig = plt.figure()
    ax = fig.add_subplot(projection="3d")
    
    # Use the PCA-transformed data for the 3D scatter plot
    # X_pca has shape (n_samples, n_components) where n_components=3
    ax.scatter(X_pca[:, 0], X_pca[:, 1], X_pca[:, 2], alpha=0.6)
    
    ax.set_xlabel("First Principal Component")
    ax.set_ylabel("Second Principal Component")
    ax.set_zlabel("Third Principal Component")
    ax.set_title("PCA Projection of Audio Embeddings (3D)")
    
    plt.show()

    vector_db.close()
