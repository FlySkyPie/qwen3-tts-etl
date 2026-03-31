import base64
import requests
from typing import Any, Dict

def embedding(audio: bytes) -> Dict[str, Any]:
    try:
        base64_data = base64.b64encode(audio).decode("utf-8")
        content_uri = f"data:audio/mpeg;base64,{base64_data}"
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
