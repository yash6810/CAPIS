import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { toast } from "sonner";
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// --- Map Controller Component ---
function MapController({ selectedProject }: { selectedProject: any }) {
  const map = useMap();

  useEffect(() => {
    if (selectedProject) {
      const geoJsonLayer = new L.GeoJSON(selectedProject);
      map.fitBounds(geoJsonLayer.getBounds());
    }
  }, [selectedProject, map]);

  return null;
}

interface MapSectionProps {
  projects: any[];
  selectedProject: any | null;
  onEachFeature: (feature: any, layer: any) => void;
  style: (feature?: any) => any;
  onProjectSelect: (project: any) => void;
}

const MapSection = ({ projects, selectedProject, onEachFeature, style, onProjectSelect }: MapSectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    const query = searchQuery.toLowerCase();
    const foundProject = projects.find(p => p.properties.name.toLowerCase().includes(query));

    if (foundProject) {
      onProjectSelect(foundProject);
      toast.success(`Navigating to ${foundProject.properties.name}`);
    } else {
      toast.error('Project not found.');
    }
  };

  const position: LatLngExpression = [28.55, 77.5];

  return (
    <section id="map-section" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Explore Your Neighborhood</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Interactive map of the project area. 
              Click on a project to see potential policy impacts.
            </p>
          </div>

          <div className="space-y-4">
            <Card className="p-4 bg-card/50 backdrop-blur-sm">
              <div className="flex gap-3">
                <Input
                  type="text"
                  placeholder="Search for a project..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1"
                />
                <Button onClick={handleSearch} className="bg-secondary hover:bg-secondary/90">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </Card>
            
            <Card className="overflow-hidden border-2 shadow-xl">
              <MapContainer
                center={position as LatLngExpression}
                zoom={11}
                style={{ height: '600px', width: '100%' }}
                className="z-0"
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                
                {projects && (
                    <GeoJSON 
                        data={projects} 
                        style={style} 
                        onEachFeature={onEachFeature} 
                    />
                )}
                <MapController selectedProject={selectedProject} />
              </MapContainer>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
