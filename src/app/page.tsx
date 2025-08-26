import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { logs, projects, services } from '@/lib/data';
import MetricCard from '@/components/dashboard/metric-card';
import { FileText, FolderKanban, Server, AlertTriangle } from 'lucide-react';
import SystemStatusGrid from '@/components/dashboard/system-status-grid';
import RecentLogsTable from '@/components/dashboard/recent-logs-table';
import ActivityChart from '@/components/dashboard/activity-chart';

export default function DashboardPage() {
  const degradedServices = services.filter(
    (s) => s.status === 'degraded' || s.status === 'outage'
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Logs"
          value={logs.length.toLocaleString()}
          icon={FileText}
        />
        <MetricCard
          title="Projects"
          value={projects.length}
          icon={FolderKanban}
        />
        <MetricCard
          title="Active Services"
          value={services.length}
          icon={Server}
        />
        <MetricCard
          title="Service Alerts"
          value={degradedServices}
          icon={AlertTriangle}
          variant={degradedServices > 0 ? 'destructive' : 'default'}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Log Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <SystemStatusGrid />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Log Entries</CardTitle>
        </CardHeader>
        <CardContent>
          <RecentLogsTable />
        </CardContent>
      </Card>
    </div>
  );
}
