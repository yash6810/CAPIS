import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from shapely.geometry import shape

app = FastAPI()

# Configure CORS
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = os.path.join(os.path.dirname(__file__), 'data', 'dummy_projects.geojson')

@app.get("/api/projects")
def get_projects():
    with open(DATA_FILE) as f:
        return json.load(f)

@app.get("/api/simulate/{project_id}")
def simulate_project(project_id: int):
    with open(DATA_FILE) as f:
        projects_data = json.load(f)
    
    project_feature = None
    for feature in projects_data['features']:
        if feature['properties']['id'] == project_id:
            project_feature = feature
            break

    if not project_feature:
        raise HTTPException(status_code=404, detail="Project not found")

    # --- Simulation Logic ---
    project_geometry = shape(project_feature['geometry'])
    project_area = project_geometry.area # Area in square degrees (proxy for size)

    # Baseline environmental values
    before_aqi = 55
    before_noise = 60

    # Impact factors (how much each "unit" of area affects the metrics)
    aqi_impact_factor = 1500
    noise_impact_factor = 1800

    # Calculate the "after" values
    after_aqi = round(before_aqi + (project_area * aqi_impact_factor))
    after_noise = round(before_noise + (project_area * noise_impact_factor))

    return {
      "projectName": project_feature['properties'].get('name', 'Unnamed Project'),
      "metrics": [
        { "name": "Air Quality", "unit": "AQI", "before": before_aqi, "after": after_aqi },
        { "name": "Noise Level", "unit": "dB", "before": before_noise, "after": after_noise }
      ]
    }