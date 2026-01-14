export interface UrlModel {
  id: string;
  originalUrl: string;
  shortCode: string;
  createdAt: string;
  clicks: number;
}

export interface VisitModel {
  id: string;
  urlId: string;
  timestamp: string;
  userAgent: string;
  ip: string; // Simulated IP
}

export interface ChartDataPoint {
  date: string;
  clicks: number;
}

export interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  source?: 'CACHE' | 'DB';
  latency?: number;
}