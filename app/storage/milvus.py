from pathlib import Path
from pymilvus import MilvusClient, DataType

db_path = (Path(__file__).parent / "../../data//milvus.db").resolve()

milvus_client = MilvusClient(str(db_path))


schema = milvus_client.create_schema(
    auto_id=False,
    enable_dynamic_field=True,
)

schema.add_field(
    field_name="id", datatype=DataType.VARCHAR, max_length=100, is_primary=True
)
schema.add_field(
    field_name="person_id",
    datatype=DataType.VARCHAR,
    max_length=100,
)
schema.add_field(
    field_name="sentence_id",
    datatype=DataType.VARCHAR,
    max_length=100,
)
schema.add_field(
    field_name="validation",
    datatype=DataType.BOOL,
)
schema.add_field(field_name="vector", datatype=DataType.FLOAT_VECTOR, dim=2048)

milvus_client.create_collection(
    collection_name="collection_d_2048",
    schema=schema,
)
