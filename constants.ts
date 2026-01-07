import { ArchitectureComponent, ArchitecturalRisk, InsightSeverity, InsightSource } from './types';

export const MOCK_COMPONENTS: ArchitectureComponent[] = [
  {
    id: 'comp-1',
    name: 'Auth Service',
    type: 'Service',
    techStack: ['Node.js', 'Express', 'Passport'],
    complexityScore: 45,
    testCoverage: 88,
    maintainabilityIndex: 92,
    status: 'Healthy'
  },
  {
    id: 'comp-2',
    name: 'Payment Processor',
    type: 'Service',
    techStack: ['Python', 'FastAPI', 'Stripe SDK'],
    complexityScore: 78,
    testCoverage: 95,
    maintainabilityIndex: 85,
    status: 'Healthy'
  },
  {
    id: 'comp-3',
    name: 'Legacy Inventory',
    type: 'Service',
    techStack: ['Java', 'Spring Boot 2', 'Hibernate'],
    complexityScore: 92,
    testCoverage: 45,
    maintainabilityIndex: 60,
    status: 'Critical'
  },
  {
    id: 'comp-4',
    name: 'Main Postgres DB',
    type: 'Database',
    techStack: ['PostgreSQL 14'],
    complexityScore: 30,
    testCoverage: 0,
    maintainabilityIndex: 90,
    status: 'Warning'
  },
  {
    id: 'comp-5',
    name: 'Web Dashboard',
    type: 'Frontend',
    techStack: ['React', 'Next.js', 'Tailwind'],
    complexityScore: 55,
    testCoverage: 70,
    maintainabilityIndex: 88,
    status: 'Healthy'
  }
];

export const INITIAL_RISKS: ArchitecturalRisk[] = [
  {
    id: 'risk-1',
    title: 'Cyclomatic Complexity High',
    description: 'The `InventoryManager.java` class exceeds the configured threshold of 25.',
    severity: InsightSeverity.HIGH,
    source: InsightSource.STATIC_ANALYSIS,
    componentId: 'comp-3'
  },
  {
    id: 'risk-2',
    title: 'Direct Database Access from Frontend',
    description: 'Detected a potential API route in Next.js connecting directly to DB without service layer.',
    severity: InsightSeverity.CRITICAL,
    source: InsightSource.STATIC_ANALYSIS,
    componentId: 'comp-5'
  }
];
