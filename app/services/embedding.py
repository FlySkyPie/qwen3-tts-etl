import base64
import mimetypes
import requests
from typing import Any, Dict

def embedding(filename: str) -> Dict[str, Any]:
    try:
        mime_type, _ = mimetypes.guess_type(filename)
        if not mime_type:
            mime_type = "application/octet-stream"
            
        with open(filename, "rb") as f:
            file_content = f.read()
            base64_data = base64.b64encode(file_content).decode("utf-8")
            content_uri = f"data:{mime_type};base64,{base64_data}"
    except Exception as e:
        raise Exception(f"Can't create URI: {str(e)}")

    url = "http://localhost:8000/embeddings"
    headers = {
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": "ANY",
        "input": content_uri,
    }

    response = requests.post(url, json=payload, headers=headers)
    
    response.raise_for_status()

    return response.json()
