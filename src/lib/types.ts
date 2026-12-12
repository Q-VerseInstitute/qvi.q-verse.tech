export type Role = 'guest' | 'researcher' | 'senior' | 'admin';

export type LayerStatus = 'STABLE' | 'UNSTABLE' | 'CRITICAL' | 'COLLAPSING' | 'ARCHIVED' | 'UNKNOWN';

export type Classification = 'PUBLIC' | 'INTERNAL' | 'RESTRICTED' | 'SECRET' | 'TOP SECRET';

export type DocStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'RESTRICTED' | 'COMPROMISED' | 'DELETED';

export type ExperimentStatus = 'ACTIVE' | 'SUSPENDED' | 'CONCLUDED' | 'TERMINATED' | 'CLOSED' | 'UNKNOWN';

export type IncidentSeverity = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export type IncidentStatus = 'OPEN' | 'CONTAINED' | 'RESOLVED' | 'CLOSED';

export type EmploymentStatus = 'ACTIVE' | 'SUSPENDED' | 'TERMINATED' | 'MISSING';

export type LogLevel = 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL' | 'UNKNOWN';

export interface Layer {
  id: string;
  designation: string;
  name: string;
  description: string;
  stability: LayerStatus;
  classification: Classification;
  experiments: string[];
  discovered: string;
  lastObserved: string;
  personnel: string[];
  documents: string[];
}

export interface Experiment {
  id: string;
  title: string;
  objective: string;
  description: string;
  layers: string[];
  participants: string[];
  personnel: string[];
  status: ExperimentStatus;
  startDate: string;
  endDate: string | null;
  documents: string[];
  incidents: string[];
}

export interface Personnel {
  id: string;
  name: string;
  position: string;
  department: string;
  clearance: number;
  status: EmploymentStatus;
  bio: string;
  documents: string[];
}

export interface Incident {
  id: string;
  severity: IncidentSeverity;
  layer: string;
  date: string;
  description: string;
  personnel: string[];
  casualties: number | null;
  status: IncidentStatus;
  related: string[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  category: string;
  source: string;
  message: string;
}

export interface DocumentMeta {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  author: string;
  authorPosition: string;
  department: string;
  created: string;
  modified: string;
  classification: Classification;
  status: DocStatus;
  layer: string | null;
  experiment: string | null;
  tags: string[];
  version: string;
}

export interface SystemNotification {
  id: string;
  level: LogLevel;
  title: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export type SectionKey =
  | 'dashboard'
  | 'layers'
  | 'experiments'
  | 'personnel'
  | 'research'
  | 'incidents'
  | 'logs'
  | 'documents'
  | 'comms';
