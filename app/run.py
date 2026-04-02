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
        data.append(json.loads(clip["vector"]))

    n_components = 3
    pca = PCA(n_components=n_components)
    X_pca = pca.fit_transform(data)
    y = 2048

    # TODO: Show PCA projected data into 3d plot

    n = 100
    fig = plt.figure()
    ax = fig.add_subplot(projection="3d")

    for m, zlow, zhigh in [("o", -50, -25), ("^", -30, -5)]:
        xs = randrange(n, 23, 32)
        ys = randrange(n, 0, 100)
        zs = randrange(n, zlow, zhigh)
        ax.scatter(xs, ys, zs, marker=m)

    ax.set_xlabel("X Label")
    ax.set_ylabel("Y Label")
    ax.set_zlabel("Z Label")

    plt.show()

    vector_db.close()
