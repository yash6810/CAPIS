import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown } from "lucide-react";

const MetricCard = ({ metric }: { metric: any }) => {
    const isImprovement = metric.after < metric.before;
    const change = metric.before === 0 ? (metric.after > 0 ? 100 : 0) : Math.round(((metric.after - metric.before) / metric.before) * 100);
    const trendColor = isImprovement ? 'text-green-600' : 'text-red-600';
    const TrendIcon = isImprovement ? TrendingDown : TrendingUp;

    return (
        <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <CardTitle>{metric.name} ({metric.unit})</CardTitle>
                    <div className={`flex items-center gap-1 ${trendColor}`}>
                        <TrendIcon className="h-4 w-4" />
                        <span className="text-sm font-bold">{change}%</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-around items-center mt-2">
                    <div className="text-center">
                        <p className="text-gray-500 text-sm">Before</p>
                        <p className="text-2xl font-bold text-gray-800">{metric.before}</p>
                    </div>
                    <div className={`text-2xl font-bold ${trendColor}`}>
                        →
                    </div>
                    <div className="text-center">
                        <p className="text-gray-500 text-sm">After</p>
                        <p className="text-2xl font-bold text-gray-800">{metric.after}</p>
                    </div>
                </div>
                <Progress value={metric.after} className="h-3 mt-4" />
            </CardContent>
        </Card>
    );
};

export default MetricCard;