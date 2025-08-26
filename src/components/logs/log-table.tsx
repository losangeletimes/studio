'use client';

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { logs, Log } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Code, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import LogInspectSheet from './log-inspect-sheet';

const LOGS_PER_PAGE = 15;

export default function LogTable() {
  const [selectedLog, setSelectedLog] = useState<Log | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredLogs = useMemo(() => {
    return logs
      .filter((log) =>
        log.message.toLowerCase().includes(filter.toLowerCase())
      )
      .filter((log) =>
        levelFilter === 'all' ? true : log.level === levelFilter
      );
  }, [filter, levelFilter]);

  const totalPages = Math.ceil(filteredLogs.length / LOGS_PER_PAGE);
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * LOGS_PER_PAGE,
    currentPage * LOGS_PER_PAGE
  );

  const handleInspect = (log: Log) => {
    setSelectedLog(log);
    setIsSheetOpen(true);
  };

  return (
    <>
      <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            className="pl-8"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <Select
          value={levelFilter}
          onValueChange={(value) => {
            setLevelFilter(value);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger className="w-full md:w-40">
            <SelectValue placeholder="Filter by level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="debug">Debug</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Level</TableHead>
              <TableHead>Message</TableHead>
              <TableHead className="w-[150px]">Source</TableHead>
              <TableHead className="w-[180px]">Timestamp</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      'font-medium',
                      log.level === 'error' &&
                        'border-destructive/50 text-destructive',
                      log.level === 'warning' &&
                        'border-yellow-500/50 text-yellow-500',
                      log.level === 'info' && 'border-primary/50 text-primary',
                      log.level === 'debug' &&
                        'border-gray-500/50 text-gray-500'
                    )}
                  >
                    {log.level}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-md truncate font-code">
                  {log.message}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {log.source}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {format(new Date(log.timestamp), 'MMM d, yyyy HH:mm:ss')}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleInspect(log)}
                  >
                    <Code className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing page {currentPage} of {totalPages}
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
      <LogInspectSheet
        log={selectedLog}
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
      />
    </>
  );
}
