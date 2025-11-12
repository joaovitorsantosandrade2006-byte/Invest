// Types for Dashboard
export interface StatCard {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

export interface TableRow {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  role: string;
  date: string;
}

export interface FilterState {
  search: string;
  status: string;
  role: string;
}
