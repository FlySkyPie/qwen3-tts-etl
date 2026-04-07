from pathlib import Path
from dataset import connect

db_path = (Path(__file__).parent / "../../data/vector.db").resolve()
vector_db = connect("sqlite:///" + str(db_path))
