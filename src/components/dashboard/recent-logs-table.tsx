import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { logs } from '@/lib/data';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

export default function RecentLogsTable() {
  const recentLogs = logs.slice(0, 5);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Level</TableHead>
          <TableHead>Message</TableHead>
          <TableHead>Source</TableHead>
          <TableHead className="text-right">Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {recentLogs.map((log) => (
          <TableRow key={log.id}>
            <TableCell>
              <Badge
                variant="outline"
                className={cn(
                  log.level === 'error' &&
                    'border-destructive text-destructive',
                  log.level === 'warning' &&
                    'border-yellow-500 text-yellow-500',
                  log.level === 'info' && 'border-primary text-primary'
                )}
              >
                {log.level}
              </Badge>
            </TableCell>
            <TableCell className="font-medium font-code max-w-sm truncate">{log.message}</TableCell>
            <TableCell className="text-muted-foreground">{log.source}</TableCell>
            <TableCell className="text-right text-muted-foreground">
              {formatDistanceToNow(new Date(log.timestamp), {
                addSuffix: true,
              })}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
