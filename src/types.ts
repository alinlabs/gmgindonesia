export type Route = 'modules' | 'sales' | 'keuangan' | 'hr' | 'gudang' | 'audit' | 'service' | 'it' | 'legal' | 'client' | 'chat' | 'attendance' | 'ai_discussion' | 'notes' | 'agenda' | 'owner' | 'owner-finansial' | 'owner-verifikasi' | 'owner-kpi' | 'owner-risiko';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface MetricCard {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: any;
}
