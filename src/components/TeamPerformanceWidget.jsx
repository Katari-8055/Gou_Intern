import { useStats } from "@/hooks/use-dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export function TeamPerformanceWidget() {
    const { data: stats, isLoading } = useStats();

    if (isLoading) return <Skeleton className="w-full h-full rounded-2xl min-h-[300px]" />;
    if (!stats) return null;

    return (
        <Card className="h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
                <CardTitle>Team Workload</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.tasksByTeam}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis
                            dataKey="team"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                            contentStyle={{
                                borderRadius: '8px',
                                border: '1px solid hsl(var(--border))',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                backgroundColor: 'hsl(var(--card))'
                            }}
                        />
                        <Bar
                            dataKey="count"
                            name="Total Tasks"
                            fill="hsl(var(--chart-1))"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={50}
                        />
                        <Bar
                            dataKey="completed"
                            name="Completed"
                            fill="hsl(var(--chart-2))"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={50}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
