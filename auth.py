import json
from gramex.transform import Transformation

@Transformation("POST", "/api/data")
def handle_data(data):
    # Simulate data processing without any auth
    response = {
        "status": "success",
        "message": "Data processed successfully!",
        "timestamp": data.get("timestamp", "now"),
        "processed_data": data.get("input", []),
        "result": [x * 2 for x in data.get("input", [])]
    }
    return [200, {"Content-Type": "application/json"}, json.dumps(response)]
    