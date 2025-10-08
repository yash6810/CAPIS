import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Building2 } from "lucide-react";
import { toast } from "sonner";

interface ScenarioComparisonProps {
  projects: any[];
  onScenarioSelect: (scenario: any) => void;
  selectedScenario: any | null;
}

const ScenarioComparison = ({ projects, onScenarioSelect, selectedScenario }: ScenarioComparisonProps) => {
  const handleSelect = (scenario: any) => {
    onScenarioSelect(scenario);
    toast.success(`Selected: ${scenario.properties.name}`);
    setTimeout(() => {
      document.getElementById('impact-dashboard')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Compare Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a project to visualize its environmental impact on the map and see detailed metrics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => {
              const isSelected = selectedScenario?.properties.id === project.properties.id;
              
              return (
                <Card
                  key={project.properties.id}
                  className={`
                    relative overflow-hidden transition-all duration-300 hover:shadow-xl
                    ${isSelected ? 'ring-2 ring-primary shadow-lg scale-[1.02]' : 'hover:scale-[1.01]'}
                    bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border-2 border-blue-500/30
                  `}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">{project.properties.name}</h3>
                          {isSelected && (
                            <Badge className="mt-1 bg-primary text-primary-foreground">
                              Selected
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      onClick={() => handleSelect(project)}
                      className="w-full bg-primary hover:bg-primary/90"
                      disabled={isSelected}
                    >
                      {isSelected ? 'Currently Selected' : 'Select Project'}
                      {!isSelected && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScenarioComparison;
