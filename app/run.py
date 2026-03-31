import dataset
from pathlib import Path

from app.services.embedding import embedding
from app.storage.sqlite import sqlite_db
from app.storage.milvus import milvus_client

table = sqlite_db["clip"]

for user in table:
    audio = user.pop("audio")
    result = embedding(audio)

    user.pop("up_votes")
    user.pop("down_votes")
    user.pop("filename")
    milvus_client.insert(
        collection_name="collection_d_2048",
        data=[
            {
                **user,
                "vector": result['data'][0]['embedding'],
            }
        ],
    )
    print(user["id"])
