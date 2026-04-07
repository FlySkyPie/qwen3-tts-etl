from pathlib import Path
from dataset import connect

db_path = (Path(__file__).parent / "../../data/memory.db").resolve()
memory_db = connect("sqlite:///" + str(db_path))
