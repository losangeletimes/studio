import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LogTable from "@/components/logs/log-table";

export default function LogsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Log Viewer</CardTitle>
        </CardHeader>
        <CardContent>
          <LogTable />
        </CardContent>
      </Card>
    </div>
  );
}
