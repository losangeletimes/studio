import { services } from '@/lib/data';
import { cn } from '@/lib/utils';
import { CheckCircle2, AlertCircle, XCircle } from 'lucide-react';

interface SystemStatusGridProps {
  isDetailed?: boolean;
}

export default function SystemStatusGrid({ isDetailed = false }: SystemStatusGridProps) {
  const displayServices = isDetailed ? services : services.slice(0, 6);

  const getStatusIcon = (status: 'operational' | 'degraded' | 'outage') => {
    switch (status) {
      case 'operational':
        return <CheckCircle2 className="h-4 w-4 text-accent" />;
      case 'degraded':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'outage':
        return <XCircle className="h-4 w-4 text-destructive" />;
    }
  };

  return (
    <div
      className={cn(
        'grid gap-4',
        isDetailed ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2'
      )}
    >
      {displayServices.map((service) => (
        <div
          key={service.name}
          className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
        >
          <div className="flex items-center gap-2">
            {getStatusIcon(service.status)}
            <span className="text-sm font-medium">{service.name}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {service.responseTime}ms
          </span>
        </div>
      ))}
    </div>
  );
}
