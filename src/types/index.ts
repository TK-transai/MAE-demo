export type CaseStatus = 'pending' | 'in_progress' | 'returned' | 'completed';

export interface Case {
  id: string;
  status: CaseStatus;
  productName: string;
  lotNumber: string;
  manufacturingDate: string;
  reviewCompletedDate: string | null;
  reviewerName: string | null;
  alerts: {
    critical: number;
    warning: number;
  };
}

export type AlertType = 'error' | 'warning';
export type AlertStatus = 'pending' | 'confirmed' | 'needs_review' | 'returned';

export interface AlertPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Alert {
  id: string;
  type: AlertType;
  page: number;
  position: AlertPosition;
  message: string;
  status: AlertStatus;
  comment?: string;
}

export interface ExtractedData {
  parameter: string;
  value: string;
  unit: string;
  page: number;
}

export interface ReviewComment {
  id: string;
  alertId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface AnalysisStep {
  id: number;
  message: string;
  completed: boolean;
}

export interface ReviewRound {
  round: number;
  totalRounds: number;
  reviewerName: string;
  role: string;
}

export interface CrossPageAnalysis {
  consistencyChecks: {
    item: string;
    status: 'ok' | 'warning' | 'error';
    detail: string;
  }[];
  statistics: {
    totalAlerts: number;
    criticalCount: number;
    warningCount: number;
    resolvedCount: number;
    pendingCount: number;
  };
  overallAssessment: string;
}
