import dataset
from pathlib import Path

db_path = (Path(__file__).parent / "../data/clips.db").resolve()
db = dataset.connect("sqlite:///" + str(db_path))


table = db["clip"]

for user in table:
    print(user["id"],user["audio"])
