import type {
  User,
  Stage,
  ProjectTask,
  DiagnosticPrompt,
  Notification,
  ProjectDocument,
  ActivityEntry,
  ConfidenceDataPoint,
  Project,
  ProjectSummary,
  ActionItem,
  PendingApproval,
  UpcomingDeadline,
  TeamMemberLoad,
} from '../types/index.ts';

export const mayaChen: User = {
  id: 'u1',
  name: 'Maya Chen',
  role: 'Instructional Designer',
  initials: 'MC',
  avatarColor: '#6366F1',
};

export const davidPark: User = {
  id: 'u2',
  name: 'David Park',
  role: 'L&D Project Lead',
  initials: 'DP',
  avatarColor: '#0891B2',
};

export const sarahMartinez: User = {
  id: 'u3',
  name: 'Sarah Martinez',
  role: 'VP of Sales Enablement',
  initials: 'SM',
  avatarColor: '#D946EF',
};

const jamesWilson: User = {
  id: 'u4',
  name: 'James Wilson',
  role: 'Visual Designer',
  initials: 'JW',
  avatarColor: '#F59E0B',
};

const lisaKim: User = {
  id: 'u5',
  name: 'Lisa Kim',
  role: 'LMS Administrator',
  initials: 'LK',
  avatarColor: '#10B981',
};

export const stage4Tasks: ProjectTask[] = [
  { id: 't1', title: 'Learning objectives finalized', status: 'completed' },
  { id: 't2', title: 'Content outline approved', status: 'completed' },
  { id: 't3', title: 'Storyboard review', status: 'blocked' },
  { id: 't4', title: 'Visual design mockups', status: 'not-started' },
  { id: 't5', title: 'Interactive prototype', status: 'not-started' },
  { id: 't6', title: 'Assessment design', status: 'not-started' },
];

export const stages: Stage[] = [
  {
    id: 1,
    name: 'Needs Analysis',
    confidence: 92,
    status: 'completed',
    assignees: [davidPark, mayaChen],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 2,
    name: 'Stakeholder Alignment',
    confidence: 88,
    status: 'completed',
    assignees: [davidPark, sarahMartinez],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 3,
    name: 'Scope & Planning',
    confidence: 85,
    status: 'completed',
    assignees: [davidPark, mayaChen, jamesWilson],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 4,
    name: 'Design & Development',
    confidence: 78,
    status: 'current',
    assignees: [mayaChen, jamesWilson, lisaKim],
    tasks: stage4Tasks,
    deadline: 'Mar 15, 2026',
    daysRemaining: 25,
  },
  {
    id: 5,
    name: 'Review & QA',
    confidence: null,
    status: 'future',
    assignees: [],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 6,
    name: 'Pilot / UAT',
    confidence: null,
    status: 'future',
    assignees: [],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 7,
    name: 'Launch & Delivery',
    confidence: null,
    status: 'future',
    assignees: [],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
  {
    id: 8,
    name: 'Impact Measurement',
    confidence: null,
    status: 'future',
    assignees: [],
    tasks: [],
    deadline: null,
    daysRemaining: null,
  },
];

export const diagnosticPrompts: DiagnosticPrompt[] = [
  {
    id: 'd1',
    question: 'Is the learning solution addressing a verified performance gap, or was it requested without needs analysis?',
    isChecked: false,
    response: '',
  },
  {
    id: 'd2',
    question: 'Are all required SMEs and reviewers confirmed and available for the remaining timeline?',
    isChecked: false,
    response: '',
  },
  {
    id: 'd3',
    question: 'Has scope changed since the original project brief was approved?',
    isChecked: false,
    response: '',
  },
  {
    id: 'd4',
    question: 'Can any deliverables be descoped or phased to meet the deadline?',
    isChecked: false,
    response: '',
  },
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'confidence-drop',
    title: 'Confidence dropped to 63% on Stage 4: Design & Development',
    projectName: 'Sales Onboarding Program Redesign',
    updatedBy: mayaChen,
    timeAgo: '2 min ago',
    reasonPreview: 'SME availability fell through. Content review delayed...',
    isRead: false,
    stage: 'Stage 4: Design & Development',
    confidenceValue: 63,
    flagLevel: 'yellow',
  },
  {
    id: 'n2',
    type: 'stage-complete',
    title: 'Stage 3: Scope & Planning marked complete',
    projectName: 'Sales Onboarding Program Redesign',
    updatedBy: davidPark,
    timeAgo: '3 days ago',
    reasonPreview: 'All deliverables approved, timeline confirmed.',
    isRead: true,
    stage: 'Stage 3: Scope & Planning',
    confidenceValue: 85,
    flagLevel: 'green',
  },
  {
    id: 'n3',
    type: 'document-update',
    title: 'Storyboard v2 submitted for review',
    projectName: 'Sales Onboarding Program Redesign',
    updatedBy: mayaChen,
    timeAgo: 'Yesterday',
    reasonPreview: 'Updated storyboard with revised content flow.',
    isRead: true,
    stage: 'Stage 4: Design & Development',
    confidenceValue: 78,
    flagLevel: 'green',
  },
];

export const documents: ProjectDocument[] = [
  { id: 'doc1', name: 'Design Brief', status: 'approved' },
  { id: 'doc2', name: 'Storyboard v2', status: 'pending' },
  { id: 'doc3', name: 'Content Outline', status: 'approved' },
  { id: 'doc4', name: 'Visual Style Guide', status: 'in-review' },
  { id: 'doc5', name: 'Assessment Framework', status: 'draft' },
];

export const activityLog: ActivityEntry[] = [
  { id: 'a1', message: 'Maya Chen updated confidence on Stage 4 to 63%', timeAgo: '10 min ago' },
  { id: 'a2', message: 'Storyboard v2 submitted for review', timeAgo: 'Yesterday' },
  { id: 'a3', message: 'Stage 3 marked complete', timeAgo: '3 days ago' },
  { id: 'a4', message: 'Design Brief approved by Sarah Martinez', timeAgo: '1 week ago' },
];

function generateTrendData(): ConfidenceDataPoint[] {
  const data: ConfidenceDataPoint[] = [];
  const baseDate = new Date('2026-01-19');

  for (let i = 0; i < 30; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    let value: number;
    if (i < 10) {
      value = 80 + Math.round(Math.random() * 5);
    } else if (i < 20) {
      value = 78 + Math.round(Math.random() * 4 - 2);
    } else if (i < 26) {
      value = 76 - Math.round((i - 20) * 1.5);
    } else {
      value = 68 - Math.round((i - 26) * 1.5);
    }

    data.push({ date: dateStr, value: Math.max(60, Math.min(90, value)) });
  }

  data[data.length - 1]!.value = 63;
  data[data.length - 2]!.value = 68;
  data[data.length - 3]!.value = 72;
  data[data.length - 4]!.value = 76;
  data[data.length - 5]!.value = 78;

  return data;
}

export const confidenceTrend = generateTrendData();

export const project: Project = {
  id: 'p1',
  name: 'Sales Onboarding Program Redesign',
  overallConfidence: 71,
  timeline: { start: 'Jan 15, 2026', end: 'Apr 30, 2026' },
  stages,
  documents,
  activityLog,
  confidenceTrend,
  teamSize: 12,
  pendingApprovals: 4,
};

// --- Lead Home: David's multi-project world ---

const rachelTan: User = {
  id: 'u6',
  name: 'Rachel Tan',
  role: 'Instructional Designer',
  initials: 'RT',
  avatarColor: '#EC4899',
};

const tomBrady: User = {
  id: 'u7',
  name: 'Tom Brady',
  role: 'Content Developer',
  initials: 'TB',
  avatarColor: '#8B5CF6',
};

const annaLee: User = {
  id: 'u8',
  name: 'Anna Lee',
  role: 'LMS Specialist',
  initials: 'AL',
  avatarColor: '#14B8A6',
};

export const davidProjects: ProjectSummary[] = [
  {
    id: 'p1',
    name: 'Sales Onboarding Program Redesign',
    currentStage: 'Design & Development',
    stageNumber: 4,
    confidence: 71,
    flagLevel: 'yellow',
    deadline: 'Apr 30, 2026',
    isHighlighted: true,
  },
  {
    id: 'p2',
    name: 'Safety Compliance Refresh',
    currentStage: 'Review & QA',
    stageNumber: 5,
    confidence: 88,
    flagLevel: 'green',
    deadline: 'Mar 20, 2026',
  },
  {
    id: 'p3',
    name: 'Leadership Development Program',
    currentStage: 'Scope & Planning',
    stageNumber: 3,
    confidence: 82,
    flagLevel: 'green',
    deadline: 'Jun 15, 2026',
  },
  {
    id: 'p4',
    name: 'Product Knowledge Certification',
    currentStage: 'Pilot / UAT',
    stageNumber: 6,
    confidence: 91,
    flagLevel: 'green',
    deadline: 'Mar 1, 2026',
  },
  {
    id: 'p5',
    name: 'Field Engineer Technical Training',
    currentStage: 'Design & Development',
    stageNumber: 4,
    confidence: 74,
    flagLevel: 'yellow',
    deadline: 'May 30, 2026',
  },
  {
    id: 'p6',
    name: 'Customer Service Excellence',
    currentStage: 'Needs Analysis',
    stageNumber: 1,
    confidence: 95,
    flagLevel: 'green',
    deadline: 'Aug 1, 2026',
  },
];

export const actionItems: ActionItem[] = [
  {
    id: 'ai1',
    type: 'confidence-drop',
    title: 'Confidence dropped to 63% on Stage 4: Design & Development',
    projectName: 'Sales Onboarding Program Redesign',
    detail: 'SME availability fell through. Content review delayed 2 weeks.',
    timeAgo: '2 min ago',
    flagLevel: 'yellow',
    isNew: true,
  },
  {
    id: 'ai2',
    type: 'approval-needed',
    title: 'Storyboard v2 awaiting your review',
    projectName: 'Sales Onboarding Program Redesign',
    detail: 'Submitted by Maya Chen. Blocking Stage 4 progress.',
    timeAgo: '1 day ago',
    flagLevel: 'yellow',
    isNew: true,
  },
  {
    id: 'ai3',
    type: 'deadline-warning',
    title: 'Pilot launch in 11 days',
    projectName: 'Product Knowledge Certification',
    detail: 'UAT feedback collection closing Feb 28. 3 open items remain.',
    timeAgo: '3 hours ago',
    flagLevel: 'green',
    isNew: false,
  },
  {
    id: 'ai4',
    type: 'overdue-task',
    title: 'SME interview notes overdue by 2 days',
    projectName: 'Field Engineer Technical Training',
    detail: 'Rachel Tan has not uploaded interview transcripts.',
    timeAgo: '2 days ago',
    flagLevel: 'yellow',
    isNew: false,
  },
];

export const pendingApprovals: PendingApproval[] = [
  {
    id: 'pa1',
    documentName: 'Storyboard v2',
    projectName: 'Sales Onboarding Program Redesign',
    submittedBy: mayaChen,
    timeAgo: '1 day ago',
  },
  {
    id: 'pa2',
    documentName: 'Assessment Rubric',
    projectName: 'Product Knowledge Certification',
    submittedBy: annaLee,
    timeAgo: '2 days ago',
  },
  {
    id: 'pa3',
    documentName: 'Scope Document v3',
    projectName: 'Leadership Development Program',
    submittedBy: rachelTan,
    timeAgo: '3 days ago',
  },
];

export const upcomingDeadlines: UpcomingDeadline[] = [
  {
    id: 'ud1',
    task: 'Pilot launch',
    projectName: 'Product Knowledge Certification',
    dueDate: 'Mar 1',
    daysLeft: 11,
    assignee: annaLee,
  },
  {
    id: 'ud2',
    task: 'Storyboard final approval',
    projectName: 'Sales Onboarding Program Redesign',
    dueDate: 'Mar 4',
    daysLeft: 14,
    assignee: mayaChen,
  },
  {
    id: 'ud3',
    task: 'QA review complete',
    projectName: 'Safety Compliance Refresh',
    dueDate: 'Mar 6',
    daysLeft: 16,
    assignee: tomBrady,
  },
  {
    id: 'ud4',
    task: 'Scope sign-off',
    projectName: 'Leadership Development Program',
    dueDate: 'Mar 10',
    daysLeft: 20,
    assignee: rachelTan,
  },
  {
    id: 'ud5',
    task: 'Design mockups handoff',
    projectName: 'Field Engineer Technical Training',
    dueDate: 'Mar 12',
    daysLeft: 22,
    assignee: jamesWilson,
  },
];

export const teamCapacity: TeamMemberLoad[] = [
  { user: mayaChen, activeProjects: 3, openTasks: 8, status: 'overloaded' },
  { user: jamesWilson, activeProjects: 2, openTasks: 5, status: 'busy' },
  { user: rachelTan, activeProjects: 2, openTasks: 4, status: 'busy' },
  { user: lisaKim, activeProjects: 1, openTasks: 2, status: 'available' },
  { user: annaLee, activeProjects: 2, openTasks: 6, status: 'busy' },
  { user: tomBrady, activeProjects: 1, openTasks: 3, status: 'available' },
];
