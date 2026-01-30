import { useTasks } from "@/hooks/use-tasks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function UpcomingDeadlinesWidget() {
    const { tasks, isLoading } = useTasks();

    if (isLoading) return <Skeleton className="w-full h-full rounded-2xl min-h-[300px]" />;

    // Filter pending tasks sorted by deadline
    const upcomingTasks = tasks
        .filter(t => t.status !== 'Completed' && t.deadline)
        .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
        .slice(0, 5);

    return (
        <Card className="h-full flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-500" />
                    Upcoming Deadlines
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
                {upcomingTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                        <p>No pending deadlines</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {upcomingTasks.map(task => (
                            <div key={task.id} className="flex items-start justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                                <div>
                                    <h4 className="font-medium line-clamp-1">{task.title}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Badge variant="outline" className="text-xs h-5 px-1.5 font-normal">
                                            {task.priority}
                                        </Badge>
                                        {task.assignedToName && (
                                            <span className="text-xs text-muted-foreground">{task.assignedToName}</span>
                                        )}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-medium text-destructive">
                                        {format(new Date(task.deadline), 'MMM d')}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
