export type Project = {
  id: string;
  name: string;
  description: string;
  lastActivity: string;
};

export type Log = {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  message: string;
  source: string;
  projectId: string;
  data?: Record<string, any>;
};

export type ServiceStatus = {
  name: string;
  status: 'operational' | 'degraded' | 'outage';
  responseTime: number;
};

export const projects: Project[] = [
  { id: 'proj-1', name: 'Oasis Paradise IDX', description: 'Main gateway and services for the Oasis project.', lastActivity: '2 hours ago' },
  { id: 'proj-2', name: 'Maya Evergreen Core', description: 'Core logic and character services for Maya Evergreen.', lastActivity: '5 hours ago' },
  { id: 'proj-3', name: 'DebugVision Internal', description: 'Monitoring and logging for the DebugVision platform itself.', lastActivity: '1 day ago' },
  { id: 'proj-4', name: 'QuantumLeap Engine', description: 'Next-gen physics simulation engine.', lastActivity: '3 days ago' },
];

export const logs: Log[] = [
  {
    id: 'log-1',
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    level: 'error',
    message: 'StreamJsonRpc.ConnectionLostException: Connection lost',
    source: 'RpcService',
    projectId: 'proj-2',
    data: { rpcMethod: 'GetCharacterState', duration: 30000, attempts: 3 },
  },
  {
    id: 'log-2',
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    level: 'warning',
    message: 'High memory usage detected: 92%',
    source: 'APIGateway',
    projectId: 'proj-1',
    data: { memory: '14.7GB/16GB', threshold: '90%' },
  },
  {
    id: 'log-3',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    level: 'info',
    message: 'User authentication successful',
    source: 'AuthService',
    projectId: 'proj-1',
    data: { userId: 'user-12345', ip: '192.168.1.100' },
  },
  {
    id: 'log-4',
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    level: 'debug',
    message: 'Payload received for /v1/process',
    source: 'IngestionSvc',
    projectId: 'proj-3',
    data: { payloadSize: '2.5KB', headers: { 'X-Request-ID': 'abc-123' } },
  },
  {
    id: 'log-5',
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    level: 'info',
    message: 'Database migration #20240815 completed successfully.',
    source: 'DB-Migrator',
    projectId: 'proj-4',
  },
  {
    id: 'log-6',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    level: 'error',
    message: 'Failed to connect to database: Connection timed out',
    source: 'APIGateway',
    projectId: 'proj-1',
    data: { dbHost: 'db.prod.internal', port: 5432 },
  },
  {
    id: 'log-7',
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    level: 'info',
    message: 'New user registered: maya.evergreen@example.com',
    source: 'UserService',
    projectId: 'proj-2',
  },
   ...Array.from({ length: 50 }, (_, i) => ({
    id: `log-extra-${i}`,
    timestamp: new Date(Date.now() - (i + 10) * 60 * 60 * 1000).toISOString(),
    level: (['info', 'warning', 'error', 'debug'] as const)[i % 4],
    message: `Synthetic log entry number ${i + 1}`,
    source: `Source-${i % 5}`,
    projectId: `proj-${(i % 4) + 1}`,
    data: { index: i, generated: true },
  }))
];

export const services: ServiceStatus[] = [
    { name: 'API Gateway', status: 'operational', responseTime: 89 },
    { name: 'Database', status: 'operational', responseTime: 42 },
    { name: 'Authentication', status: 'operational', responseTime: 120 },
    { name: 'RPC Service', status: 'degraded', responseTime: 1540 },
    { name: 'Log Ingestion', status: 'operational', responseTime: 25 },
    { name: 'Frontend', status: 'operational', responseTime: 12 },
    { name: 'Quantum Physics', status: 'outage', responseTime: 9999 },
];
