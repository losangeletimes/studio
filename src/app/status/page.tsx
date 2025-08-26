import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import SystemStatusGrid from "@/components/dashboard/system-status-grid";

export default function StatusPage() {
  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-3xl font-bold tracking-tight">Server Status</h1>
      <Card>
        <CardHeader>
          <CardTitle>Live Service Monitoring</CardTitle>
        </CardHeader>
        <CardContent>
          <SystemStatusGrid isDetailed={true} />
        </CardContent>
      </Card>
    </div>
  );
}
