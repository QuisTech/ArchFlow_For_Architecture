export enum InsightSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum InsightSource {
  STATIC_ANALYSIS = 'STATIC_ANALYSIS',
  AI_SYNTHESIS = 'AI_SYNTHESIS',
  USER_DEFINED = 'USER_DEFINED'
}

export interface Metric {
  label: string;
  value: string | number;
  change?: number; // percentage
  trend: 'up' | 'down' | 'neutral';
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  type: 'Service' | 'Database' | 'Queue' | 'Frontend' | 'Library';
  techStack: string[];
  complexityScore: number; // 0-100
  testCoverage: number; // 0-100
  maintainabilityIndex: number; // 0-100
  status: 'Healthy' | 'Warning' | 'Critical';
}

export interface ArchitecturalRisk {
  id: string;
  title: string;
  description: string;
  severity: InsightSeverity;
  source: InsightSource;
  componentId?: string;
  remediation?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}
