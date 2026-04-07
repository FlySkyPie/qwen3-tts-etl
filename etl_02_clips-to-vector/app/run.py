from typing import List, Dict
from tqdm import tqdm
import json

from app.services.embedding import embedding
from app.services.graceful_killer import GracefulKiller
from app.storage.data import sqlite_db

from app.storage.memory import memory_db
from app.storage.vector import vector_db

if __name__ == "__main__":
    killer = GracefulKiller()

    table = sqlite_db["clip"]
    progress_tb = memory_db["progress"]

    previous_progress = None
    if len(progress_tb) > 0:
        res = list(memory_db.query("SELECT * FROM progress ORDER BY id DESC LIMIT 1"))
        if res:
            previous_progress = res[0]

    continue_process = False
    batch: List[Dict] = []

    for clip in tqdm(table):
        if previous_progress:
            if not continue_process:
                if clip["id"] == previous_progress["checkpoint"]:
                    continue_process = True
                # Skip when checkpoint is not reached
                continue

        audio = clip.pop("audio")
        result = embedding(audio)

        # Remove fields not stored into milvus
        clip.pop("up_votes", None)
        clip.pop("down_votes", None)
        clip.pop("filename", None)

        uid = clip.pop("id", None)

        batch.append(
            {
                **clip,
                "uid": uid,
                "vector": json.dumps(result.data[0].embedding),
            }
        )

        if killer.kill_now:
            print("Graceful exit...")
            break

        if len(batch) >= 100:
            vector_db.begin()
            for item in batch:
                vector_db["clip"].insert(item)
            vector_db.commit()

            progress_tb.insert(dict(checkpoint=batch[-1]["uid"]))
            batch = []

    if killer.kill_now:
        # Milvus no longer available when signal is triggered.
        batch = []
    if batch:
        vector_db.begin()
        for item in batch:
            vector_db["clip"].insert(item)
        vector_db.commit()

        progress_tb.insert(dict(checkpoint=batch[-1]["uid"]))

    sqlite_db.close()
    vector_db.close()
    memory_db.close()
