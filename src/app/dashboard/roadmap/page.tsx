'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, GitMerge } from 'lucide-react';
import { complianceTasks } from '../compliance/data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const statusVariantMap: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    'Completed': 'default',
    'Pending': 'destructive',
    'Work In Progress': 'secondary',
};

// Sort tasks to represent a timeline. A more robust solution would use dates.
const sortedTasks = [...complianceTasks].sort((a, b) => a.id - b.id);

export default function RoadmapPage() {
  const handleDownload = () => {
    const headers = ['ID', 'Task', 'Due Date', 'Status', 'Remarks'];
    const data = sortedTasks.map(task => [task.id, task.compliance, task.dueDate, task.status, task.remarks].join(','));
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...data].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "compliance_roadmap.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Compliance Roadmap</h1>
          <p className="text-muted-foreground">
            A timeline of all compliance tasks and their history.
          </p>
        </div>
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" /> Download Roadmap
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Task History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative pl-6">
            {/* Timeline line */}
            <div className="absolute left-9 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-8">
              {sortedTasks.map((task, index) => (
                <div key={task.id} className="relative flex items-start gap-6">
                  {/* Timeline dot */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-background border-2 border-primary z-10">
                    <GitMerge className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 pt-1.5">
                    <p className="font-semibold">{task.compliance}</p>
                    <p className="text-sm text-muted-foreground">Due: {task.dueDate}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <Badge variant={statusVariantMap[task.status] || 'outline'}>
                        {task.status}
                      </Badge>
                      <p className="text-sm text-muted-foreground">Remarks: {task.remarks}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
