import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: 'default' | 'destructive';
}

export default function MetricCard({
  title,
  value,
  icon: Icon,
  variant = 'default',
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        variant === 'destructive' && 'border-destructive/50 bg-destructive/10'
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon
          className={cn(
            'h-4 w-4 text-muted-foreground',
            variant === 'destructive' && 'text-destructive'
          )}
        />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
