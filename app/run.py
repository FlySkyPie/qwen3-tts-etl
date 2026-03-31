from tqdm import tqdm

from app.services.embedding import embedding
from app.storage.sqlite import sqlite_db
from app.storage.milvus import milvus_client

table = sqlite_db["clip"]

batch = []
count: int = 0

for user in tqdm(table):
    audio = user.pop("audio")
    result = embedding(audio)

    user.pop("up_votes")
    user.pop("down_votes")
    user.pop("filename")
    batch.append(
        {
            **user,
            "vector": result.data[0].embedding,
        }
    )
    count += 1

    if len(batch) >= 100:
        milvus_client.insert(
            collection_name="collection_d_2048",
            data=batch,
        )
        batch = []

if batch:
    milvus_client.insert(
        collection_name="collection_d_2048",
        data=batch,
    )
