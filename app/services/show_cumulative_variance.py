from typing import List
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt
import numpy as np

def show_cumulative_variance(data:List[List[float]] ):
    n_components = 100
    pca = PCA(n_components=n_components)
    pca.fit_transform(data)

    explained_variance = pca.explained_variance_ratio_
    cumulative_variance = np.cumsum(explained_variance)

    plt.figure(figsize=(10, 6))

    bars = plt.bar(range(1, n_components + 1), explained_variance, alpha=0.7, 
                align='center', label='Individual explained variance', color='g')

    plt.step(range(1, n_components + 1), cumulative_variance, where='mid',
            label='Cumulative explained variance', color='red')

    for i, v in enumerate(explained_variance):
        plt.text(i + 1, v + 0.01, f"{v:.2%}", ha='center')

    plt.ylabel('Explained variance ratio')
    plt.xlabel('Principal component index')
    plt.title('Explained Variance by Principal Components')
    plt.xticks(range(1, n_components + 1))
    plt.legend(loc='best')
    plt.grid(axis='y', linestyle='--', alpha=0.7)
    plt.show()
