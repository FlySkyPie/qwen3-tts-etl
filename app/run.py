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
import colorsys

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
    geners: List[Literal["male_masculine", "female_feminine", ""]] = []
    ages: List[
        Literal[
            "teens",
            "twenties",
            "thirties",
            "fourties",
            "fifties",
            "sixties",
            "seventies",
            "",
        ]
    ] = []

    for clip in tqdm(samples):
        vector_str = clip["vector"]
        if vector_str is None:
            print(f"Warning: Skipping clip with None vector: {clip}")
            continue

        person = sqlite_db["person"].find_one(id=clip["person_id"])
        data.append(json.loads(vector_str))
        geners.append(person["gender"])
        ages.append(person["age"])

    # PCA
    print("Processing PCA...")
    n_components = 3
    pca = PCA(n_components=n_components)
    X_pca = pca.fit_transform(data)

    # UMAP
    # print("Processing UMAP...")
    # umap = UMAP(n_components=3).fit_transform(X_pca)

    # t-SNE
    # print("Processing t-SNE...")
    # tsne = TSNE(
    #     n_components=3,
    #     learning_rate="auto",
    #     init="random",
    #     perplexity=3,
    # ).fit_transform(X_pca)

    # print("Processing ISOMAP...")
    # isomap = Isomap(n_components=3).fit_transform(X_pca)

    # Show 3D point plot
    fig = plt.figure()
    ax = fig.add_subplot(projection="3d")

    # Use the PCA-transformed data for the 3D scatter plot
    # X_pca has shape (n_samples, n_components) where n_components=3
    # Define colors based on gender
    gender_colors = []
    for gender in geners:
        if gender == "male_masculine":
            gender_colors.append("blue")
        elif gender == "female_feminine":
            gender_colors.append("pink")
        else:
            gender_colors.append("gray")

    age_map = {
        "teens": 0.8,
        "twenties": 0.7,
        "thirties": 0.6,
        "fourties": 0.5,
        "fifties": 0.4,
        "sixties": 0.3,
        "seventies": 0.2,
        "": 0.5, # Default for unknown age
    }

    age_gender_colors = []

    for gender, age in zip(geners, ages):
        # 1. Determine base Hue (Blue for male, Pink/Red for female, Gray for unknown)
        if gender == "male_masculine":
            h, l, s = colorsys.rgb_to_hls(*mcolors.to_rgb("blue"))
        elif gender == "female_feminine":
            # Using a deeper pink/hotpink as base to ensure it doesn't wash out when lightened
            h, l, s = colorsys.rgb_to_hls(*mcolors.to_rgb("deeppink"))
        else:
            h, l, s = colorsys.rgb_to_hls(*mcolors.to_rgb("gray"))

        # 2. Override Lightness based on age map
        # We use the age_map value directly as the Lightness (0.2 is dark, 0.8 is light)
        target_l = age_map.get(age, 0.5)
        
        # 3. Convert back to RGB
        rgb = colorsys.hls_to_rgb(h, target_l, s)
        age_gender_colors.append(rgb)

    # Create scatter plot with different colors for each gender
    ax.scatter(X_pca[:, 0], X_pca[:, 1], X_pca[:, 2], c=age_gender_colors, alpha=0.6)

    ax.set_xlabel("dim₁")
    ax.set_ylabel("dim₂")
    ax.set_zlabel("dim₃")
    ax.set_title("PCA of Audio Embeddings (3D)")

    legend_elements = [
        Line2D([0], [0], marker='o', color='w', label='Male',
               markerfacecolor='blue', markersize=10),
        Line2D([0], [0], marker='o', color='w', label='Female',
               markerfacecolor='pink', markersize=10),
        Line2D([0], [0], marker='o', color='w', label='Unknown',
               markerfacecolor='gray', markersize=10),
    ]

    ax.legend(handles=legend_elements, loc='upper right', title="Genders")
    
    plt.show()

    vector_db.close()
    sqlite_db.close()
