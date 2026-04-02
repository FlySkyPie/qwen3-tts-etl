from pathlib import Path
from dataset import connect

db_path = (Path(__file__).parent / "../../data/clips.db").resolve()
sqlite_db = connect("sqlite:///" + str(db_path))
