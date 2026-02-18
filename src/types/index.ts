export interface User {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
}

export type TaskStatus = 'completed' | 'in-progress' | 'blocked' | 'not-started';

export interface ProjectTask {
  id: string;
  title: string;
  status: TaskStatus;
}

export type StageStatus = 'completed' | 'current' | 'future';

export interface Stage {
  id: number;
  name: string;
  confidence: number | null;
  status: StageStatus;
  assignees: User[];
  tasks: ProjectTask[];
  deadline: string | null;
  daysRemaining: number | null;
}

export interface DiagnosticPrompt {
  id: string;
  question: string;
  isChecked: boolean;
  response: string;
}

export interface Notification {
  id: string;
  type: 'confidence-drop' | 'stage-complete' | 'document-update';
  title: string;
  projectName: string;
  updatedBy: User;
  timeAgo: string;
  reasonPreview: string;
  isRead: boolean;
  stage: string;
  confidenceValue: number;
  flagLevel: 'green' | 'yellow' | 'red';
}

export type DocumentStatus = 'approved' | 'pending' | 'in-review' | 'draft';

export interface ProjectDocument {
  id: string;
  name: string;
  status: DocumentStatus;
}

export interface ActivityEntry {
  id: string;
  message: string;
  timeAgo: string;
}

export interface ConfidenceDataPoint {
  date: string;
  value: number;
}

export interface Project {
  id: string;
  name: string;
  overallConfidence: number;
  timeline: { start: string; end: string };
  stages: Stage[];
  documents: ProjectDocument[];
  activityLog: ActivityEntry[];
  confidenceTrend: ConfidenceDataPoint[];
  teamSize: number;
  pendingApprovals: number;
}

export interface ProjectSummary {
  id: string;
  name: string;
  currentStage: string;
  stageNumber: number;
  confidence: number;
  flagLevel: 'green' | 'yellow' | 'red';
  deadline: string;
  isHighlighted?: boolean;
}

export interface ActionItem {
  id: string;
  type: 'confidence-drop' | 'approval-needed' | 'overdue-task' | 'deadline-warning';
  title: string;
  projectName: string;
  detail: string;
  timeAgo: string;
  flagLevel: 'green' | 'yellow' | 'red';
  isNew: boolean;
}

export interface PendingApproval {
  id: string;
  documentName: string;
  projectName: string;
  submittedBy: User;
  timeAgo: string;
}

export interface UpcomingDeadline {
  id: string;
  task: string;
  projectName: string;
  dueDate: string;
  daysLeft: number;
  assignee: User;
}

export interface TeamMemberLoad {
  user: User;
  activeProjects: number;
  openTasks: number;
  status: 'available' | 'busy' | 'overloaded';
}
