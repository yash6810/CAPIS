import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import MetricCard from '@/components/MetricCard';
import ScenarioComparison from '@/components/ScenarioComparison';
import MapSection from '@/components/MapSection';

function Index() {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [simulationResult, setSimulationResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/projects').then(response => {
        setProjects(response.data.features);
    }).catch(error => console.error("Error fetching projects:", error));
  }, []);

  const handleSimulate = () => {
    if (selectedProjectId === null) return;
    setLoading(true);
    setSimulationResult(null);
    axios.get(`http://127.0.0.1:8000/api/simulate/${selectedProjectId}`)
        .then(response => {
            setSimulationResult(response.data);
        })
        .catch(error => {
            console.error("Error fetching simulation data:", error);
            alert("Error fetching simulation data. See console for details.");
        })
        .finally(() => {
            setLoading(false);
        });
  };

  const handleScenarioSelect = (project: any) => {
    setSelectedProject(project);
    setSelectedProjectId(project.properties.id);
  };

  useEffect(() => {
    if (selectedProject) {
      handleSimulate();
    }
  }, [selectedProject]);

  const onEachFeature = (feature: any, layer: any) => {
    layer.on({
      click: () => {
        handleScenarioSelect(feature);
      },
    });
  };

  const style = useCallback((feature?: any) => {
    if (!feature) return {};
    const isSelected = feature.properties.id === selectedProjectId;
    return {
      fillColor: isSelected ? '#0d9488' : '#14b8a6',
      weight: 2,
      opacity: 1,
      color: 'white',
      fillOpacity: 0.7,
    };
  }, [selectedProjectId]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <MapSection 
          projects={projects}
          selectedProject={selectedProject}
          onEachFeature={onEachFeature}
          style={style}
          onProjectSelect={handleScenarioSelect}
        />
        
        <div id="scenario-comparison-section">
        <ScenarioComparison 
          projects={projects}
          onScenarioSelect={handleScenarioSelect}
          selectedScenario={selectedProject}
        />
        </div>

        {simulationResult && (
            <div id="impact-dashboard" className="container mx-auto p-4">
                <h3 className="text-3xl font-bold text-center my-8">Simulation Dashboard: {simulationResult.projectName}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {simulationResult.metrics.map((metric: any) => (
                        <MetricCard key={metric.name} metric={metric} />
                    ))}
                </div>
            </div>
        )}

      </main>
      <Footer />
    </div>
  );
}

export default Index;