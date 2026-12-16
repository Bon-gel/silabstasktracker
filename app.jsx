const { useState, useEffect, useMemo, createContext, useContext } = React;

// ============================================================================
// 1. CONSTANTS, ROLES, STATUSES & STRICT COLOR TOKENS
// ============================================================================

const ROLES = {
  CEO: 'CEO',
  COO: 'COO',
  EXECUTIVE: 'EXECUTIVE',
  STAFF: 'STAFF',
};

const TASK_STATUS = {
  NOT_YET_ATTENDED: 'Not Yet Attended To',
  IN_PROGRESS: 'In Progress',
  PENDING: 'Pending',
  COMPLETED: 'Completed',
};

const STATUS_CONFIG = {
  [TASK_STATUS.NOT_YET_ATTENDED]: {
    label: 'Not Yet Attended To',
    hex: '#DC2626',
    barStyle: { backgroundColor: '#DC2626' },
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    dotClass: 'bg-red-600',
    defaultPercent: 0,
  },
  [TASK_STATUS.IN_PROGRESS]: {
    label: 'In Progress',
    hex: '#EAB308',
    barStyle: { backgroundColor: '#EAB308' },
    badgeClass: 'bg-yellow-50 text-yellow-800 border-yellow-300',
    dotClass: 'bg-yellow-500',
    defaultPercent: 50,
  },
  [TASK_STATUS.PENDING]: {
    label: 'Pending',
    hex: '#7C3AED',
    barStyle: { backgroundColor: '#7C3AED' },
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    dotClass: 'bg-purple-600',
    defaultPercent: 35,
  },
  [TASK_STATUS.COMPLETED]: {
    label: 'Completed',
    hex: '#16A34A',
    barStyle: { backgroundColor: '#16A34A' },
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-green-600',
    defaultPercent: 100,
  },
};

function Icon({ name, className = 'w-4 h-4' }) {
  const icons = {
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    lock: <g><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></g>,
    logout: <g><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></g>,
    dashboard: <g><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></g>,
    chart: <g><path d="M3 3v18h18" /><rect x="7" y="10" width="3" height="7" /><rect x="12" y="6" width="3" height="11" /><rect x="17" y="13" width="3" height="4" /></g>,
    clock: <g><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></g>,
    checkSquare: <g><polyline points="9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></g>,
    plusCircle: <g><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></g>,
    checkCircle: <g><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></g>,
    alertCircle: <g><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></g>,
    alertTriangle: <g><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></g>,
    refresh: <g><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></g>,
    chevronDown: <polyline points="6 9 12 15 18 9" />,
    chevronUp: <polyline points="18 15 12 9 6 15" />,
    userCheck: <g><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><polyline points="17 11 19 13 23 9" /></g>,
    calendar: <g><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></g>,
    menu: <g><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></g>,
    x: <g><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></g>,
    eye: <g><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></g>,
    eyeOff: <g><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></g>,
    key: <g><circle cx="7.5" cy="15.5" r="5.5" /><path d="m21 2-9.6 9.6" /><path d="m15.5 7.5 3 3L22 7l-3-3" /></g>,
    arrowRight: <g><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></g>,
    history: <g><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></g>,
    send: <g><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></g>,
    layers: <g><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></g>,
    userCog: <g><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a4 4 0 0 1 4-4h6" /><circle cx="19" cy="17" r="2" /></g>,
    check: <polyline points="20 6 9 17 4 12" />,
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {icons[name] || null}
    </svg>
  );
}

// ============================================================================
// 2. MOCK DATA & API-READY SERVICE LAYER
// ============================================================================

const INITIAL_USERS = [
  {
    id: 'usr-001',
    staffId: 'SLB-001',
    email: 'simeon@silabs.com.ng',
    password: 'ceo123',
    name: 'Simeon Adeyemi',
    title: 'Managing Director / CEO',
    department: 'Executive Office & Tech Innovation',
    role: ROLES.CEO,
  },
  {
    id: 'usr-002',
    staffId: 'SLB-002',
    email: 'coo@silabs.com.ng',
    password: 'coo123',
    name: 'Chidinma Okafor',
    title: 'Chief Operating Officer (COO)',
    department: 'Operations Directorate',
    role: ROLES.COO,
  },
  {
    id: 'usr-003',
    staffId: 'SLB-003',
    email: 'tech@silabs.com.ng',
    password: 'exec123',
    name: 'Tunde Bakare',
    title: 'Director of Technology & Innovation',
    department: 'Technology & Innovation',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-004',
    staffId: 'SLB-004',
    email: 'pm@silabs.com.ng',
    password: 'exec123',
    name: 'Amina Yusuf',
    title: 'Director of Project Management',
    department: 'Project Management',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-005',
    staffId: 'SLB-005',
    email: 'infosec@silabs.com.ng',
    password: 'exec123',
    name: 'Emeka Nwosu',
    title: 'Director of Information Security & PR',
    department: 'InfoSec & Corporate Communications',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-006',
    staffId: 'SLB-006',
    email: 'sales@silabs.com.ng',
    password: 'exec123',
    name: 'Zainab Bello',
    title: 'Director of Marketing & Sales',
    department: 'Marketing & Sales',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-007',
    staffId: 'SLB-007',
    email: 'finance@silabs.com.ng',
    password: 'exec123',
    name: 'Olumide Daramola',
    title: 'Director of Finance & Budgeting',
    department: 'Finance & Budgeting',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-008',
    staffId: 'SLB-008',
    email: 'hr@silabs.com.ng',
    password: 'exec123',
    name: 'Ngozi Eze',
    title: 'Director of Human Resources',
    department: 'Human Resources',
    role: ROLES.EXECUTIVE,
  },
  {
    id: 'usr-101',
    staffId: 'SLB-101',
    email: 'dev1@silabs.com.ng',
    password: 'staff123',
    name: 'David Okonkwo',
    title: 'Senior Frontend Engineer',
    department: 'Technology & Innovation',
    role: ROLES.STAFF,
  },
  {
    id: 'usr-102',
    staffId: 'SLB-102',
    email: 'sec1@silabs.com.ng',
    password: 'staff123',
    name: 'Fatima Abdullahi',
    title: 'Information Security Analyst',
    department: 'InfoSec & Corporate Communications',
    role: ROLES.STAFF,
  },
  {
    id: 'usr-103',
    staffId: 'SLB-103',
    email: 'coord1@silabs.com.ng',
    password: 'staff123',
    name: 'Samuel Adeleke',
    title: 'Project Delivery Coordinator',
    department: 'Project Management',
    role: ROLES.STAFF,
  },
];

const INITIAL_TASKS = [
  {
    id: 'TSK-2026-001',
    title: '2027 Revised Departmental Terms of Reference (ToR) — Tech & Innovation',
    issueDetails:
      'Draft and submit the revised Terms of Reference incorporating the 5 governance clarifications, 2027 technical roadmap, product development priorities, and innovation KPIs for board ratification.',
    assignedById: 'usr-001',
    assignedToId: 'usr-003',
    deadline: '2026-12-18',
    status: TASK_STATUS.IN_PROGRESS,
    progressPercent: 65,
    acknowledged: true,
    acknowledgedAt: '2026-12-12 09:15',
    createdAt: '2026-12-11 14:00',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: 'Core technical roadmap completed; aligning CI/CD engineering KPIs with Operations Office.',
    deadlineHistory: [
      {
        id: 'hist-1',
        date: '2026-12-11 14:00',
        action: 'Initial Assignment',
        actor: 'Simeon Adeyemi (CEO)',
        oldDeadline: null,
        newDeadline: '2026-12-18',
        note: 'Issued per executive restructuring mandate.',
      },
    ],
  },
  {
    id: 'TSK-2026-002',
    title: 'Lightweight Result Portal — Client UAT & Penetration Sign-Off',
    issueDetails:
      'Complete vulnerability scanning, secure file upload validation (PDF/image compression guardrails), and issue final security clearance for the client lightweight result portal.',
    assignedById: 'usr-002',
    assignedToId: 'usr-005',
    deadline: '2026-12-16',
    status: TASK_STATUS.PENDING,
    progressPercent: 40,
    acknowledged: true,
    acknowledgedAt: '2026-12-10 10:42',
    createdAt: '2026-12-09 16:30',
    flaggedForCOO: true,
    proposedDeadline: '2026-12-20',
    proposedNote:
      'Awaiting staging SSL wildcard certificate provisioning from third-party DNS vendor before running final automated penetration suite.',
    followUpCycleCount: 1,
    assigneeNotes: 'Static code audit passed. Blocked on external SSL cert renewal.',
    deadlineHistory: [
      {
        id: 'hist-2a',
        date: '2026-12-09 16:30',
        action: 'Initial Assignment',
        actor: 'Chidinma Okafor (COO)',
        oldDeadline: null,
        newDeadline: '2026-12-14',
        note: 'Target completion ahead of client demo.',
      },
      {
        id: 'hist-2b',
        date: '2026-12-14 11:20',
        action: 'COO Follow-Up Approved (Cycle #1)',
        actor: 'Chidinma Okafor (COO)',
        oldDeadline: '2026-12-14',
        newDeadline: '2026-12-16',
        note: 'Granted 48-hour extension; vendor escalation ticket logged.',
      },
      {
        id: 'hist-2c',
        date: '2026-12-16 08:50',
        action: 'New Deadline Proposed by Assignee',
        actor: 'Emeka Nwosu (Director of InfoSec & PR)',
        oldDeadline: '2026-12-16',
        newDeadline: '2026-12-20',
        note: 'Awaiting staging SSL wildcard certificate provisioning from third-party DNS vendor.',
      },
    ],
  },
  {
    id: 'TSK-2026-003',
    title: 'Master Sprint Gantt Chart & Daily Standup Governance Protocol',
    issueDetails:
      'Publish the master tracking dashboard for all active client deliverables and enforce 9:00 AM daily standup escalation rules across engineering and QA.',
    assignedById: 'usr-001',
    assignedToId: 'usr-004',
    deadline: '2026-12-15',
    status: TASK_STATUS.COMPLETED,
    progressPercent: 100,
    acknowledged: true,
    acknowledgedAt: '2026-12-08 08:30',
    createdAt: '2026-12-07 17:00',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: 'Published across all project channels and adopted by all 8 directorates.',
    deadlineHistory: [
      {
        id: 'hist-3',
        date: '2026-12-07 17:00',
        action: 'Initial Assignment',
        actor: 'Simeon Adeyemi (CEO)',
        oldDeadline: null,
        newDeadline: '2026-12-15',
        note: 'Required to establish baseline delivery accountability.',
      },
    ],
  },
  {
    id: 'TSK-2026-004',
    title: 'Q1 2027 Enterprise Pipeline & Client Discovery Matrix',
    issueDetails:
      'Compile active prospective client deals, contract stages, projected NGN/USD contract values, and client demo schedule for Q1 2027.',
    assignedById: 'usr-002',
    assignedToId: 'usr-006',
    deadline: '2026-12-19',
    status: TASK_STATUS.NOT_YET_ATTENDED,
    progressPercent: 0,
    acknowledged: false,
    acknowledgedAt: null,
    createdAt: '2026-12-15 15:10',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: '',
    deadlineHistory: [
      {
        id: 'hist-4',
        date: '2026-12-15 15:10',
        action: 'Initial Assignment',
        actor: 'Chidinma Okafor (COO)',
        oldDeadline: null,
        newDeadline: '2026-12-19',
        note: 'Needed prior to Friday executive budget alignment.',
      },
    ],
  },
  {
    id: 'TSK-2026-005',
    title: 'Monthly Management Accounts & Client Milestone Billing Schedule',
    issueDetails:
      'Reconcile December departmental expenditures, publish standardized 40/40/20 client milestone payment schedules, and submit variance report.',
    assignedById: 'usr-001',
    assignedToId: 'usr-007',
    deadline: '2026-12-17',
    status: TASK_STATUS.PENDING,
    progressPercent: 55,
    acknowledged: true,
    acknowledgedAt: '2026-12-11 11:05',
    createdAt: '2026-12-10 09:00',
    flaggedForCOO: true,
    proposedDeadline: '2026-12-22',
    proposedNote:
      'Pending final cloud hosting invoice breakdown from Technology Directorate to close December infrastructure accrual.',
    followUpCycleCount: 1,
    assigneeNotes: '85% of ledger reconciled; awaiting AWS/cloud vendor statement.',
    deadlineHistory: [
      {
        id: 'hist-5a',
        date: '2026-12-10 09:00',
        action: 'Initial Assignment',
        actor: 'Simeon Adeyemi (CEO)',
        oldDeadline: null,
        newDeadline: '2026-12-17',
        note: 'Per Finance Directorate governance mandate.',
      },
      {
        id: 'hist-5b',
        date: '2026-12-16 09:40',
        action: 'New Deadline Proposed by Assignee',
        actor: 'Olumide Daramola (Director of Finance & Budgeting)',
        oldDeadline: '2026-12-17',
        newDeadline: '2026-12-22',
        note: 'Pending final cloud hosting invoice breakdown from Technology Directorate.',
      },
    ],
  },
  {
    id: 'TSK-2026-006',
    title: '2027 Staff Capacity Matrix & KPI Performance Evaluation Framework',
    issueDetails:
      'Map developer, designer, and QA utilization percentages across active sprints and finalize quarterly KPI appraisal rubrics.',
    assignedById: 'usr-002',
    assignedToId: 'usr-008',
    deadline: '2026-12-14',
    status: TASK_STATUS.COMPLETED,
    progressPercent: 100,
    acknowledged: true,
    acknowledgedAt: '2026-12-09 09:22',
    createdAt: '2026-12-08 13:45',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: 'Submitted and verified with Operations Office.',
    deadlineHistory: [
      {
        id: 'hist-6',
        date: '2026-12-08 13:45',
        action: 'Initial Assignment',
        actor: 'Chidinma Okafor (COO)',
        oldDeadline: null,
        newDeadline: '2026-12-14',
        note: 'Required for 2027 workforce planning.',
      },
    ],
  },
  {
    id: 'TSK-2026-007',
    title: 'Result Portal UI Optimization & Client-Side PDF/Image Compression',
    issueDetails:
      'Implement sub-second result preview rendering and automatic client-side PDF/JPEG compression (<400KB) for low-bandwidth mobile users.',
    assignedById: 'usr-003',
    assignedToId: 'usr-101',
    deadline: '2026-12-18',
    status: TASK_STATUS.IN_PROGRESS,
    progressPercent: 75,
    acknowledged: true,
    acknowledgedAt: '2026-12-13 09:05',
    createdAt: '2026-12-12 16:00',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: 'Image compression worker live; finalizing multi-page PDF chunked viewer.',
    deadlineHistory: [
      {
        id: 'hist-7',
        date: '2026-12-12 16:00',
        action: 'Initial Assignment',
        actor: 'Tunde Bakare (Director of Technology & Innovation)',
        oldDeadline: null,
        newDeadline: '2026-12-18',
        note: 'Sprint 2 core deliverable.',
      },
    ],
  },
  {
    id: 'TSK-2026-008',
    title: 'Role-Based Access Control (RBAC) & Malicious File Upload Audit',
    issueDetails:
      'Verify MIME-type signature inspection on all upload endpoints and audit session token expiration policies across staging APIs.',
    assignedById: 'usr-005',
    assignedToId: 'usr-102',
    deadline: '2026-12-17',
    status: TASK_STATUS.PENDING,
    progressPercent: 30,
    acknowledged: true,
    acknowledgedAt: '2026-12-14 10:15',
    createdAt: '2026-12-13 14:20',
    flaggedForCOO: true,
    proposedDeadline: '2026-12-19',
    proposedNote:
      'Waiting on backend staging environment v2.4 deployment to test multipart upload payload sanitization.',
    followUpCycleCount: 1,
    assigneeNotes: 'Test harness ready; blocked until staging v2.4 container is spun up.',
    deadlineHistory: [
      {
        id: 'hist-8a',
        date: '2026-12-13 14:20',
        action: 'Initial Assignment',
        actor: 'Emeka Nwosu (Director of InfoSec & PR)',
        oldDeadline: null,
        newDeadline: '2026-12-17',
        note: 'Mandatory pre-release security gate.',
      },
      {
        id: 'hist-8b',
        date: '2026-12-16 10:05',
        action: 'New Deadline Proposed by Assignee',
        actor: 'Fatima Abdullahi (Information Security Analyst)',
        oldDeadline: '2026-12-17',
        newDeadline: '2026-12-19',
        note: 'Waiting on backend staging environment v2.4 deployment.',
      },
    ],
  },
  {
    id: 'TSK-2026-009',
    title: 'Client UAT Feedback Log & Post-Mortem Agenda Preparation',
    issueDetails:
      'Consolidate client UAT test scripts, track sign-off checklist items, and distribute Day-14 retrospective agenda to all 8 directorates.',
    assignedById: 'usr-004',
    assignedToId: 'usr-103',
    deadline: '2026-12-20',
    status: TASK_STATUS.NOT_YET_ATTENDED,
    progressPercent: 0,
    acknowledged: false,
    acknowledgedAt: null,
    createdAt: '2026-12-16 08:15',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: '',
    deadlineHistory: [
      {
        id: 'hist-9',
        date: '2026-12-16 08:15',
        action: 'Initial Assignment',
        actor: 'Amina Yusuf (Director of Project Management)',
        oldDeadline: null,
        newDeadline: '2026-12-20',
        note: 'Prepare ahead of UAT kickoff.',
      },
    ],
  },
  {
    id: 'TSK-2026-010',
    title: 'Board Ratification Governance Package & Operations Workflow SOPs',
    issueDetails:
      'Consolidate all revised directorate Terms of Reference into the final Board Ratification Dossier and publish cross-departmental SOPs.',
    assignedById: 'usr-001',
    assignedToId: 'usr-002',
    deadline: '2026-12-21',
    status: TASK_STATUS.IN_PROGRESS,
    progressPercent: 60,
    acknowledged: true,
    acknowledgedAt: '2026-12-12 08:00',
    createdAt: '2026-12-11 18:00',
    flaggedForCOO: false,
    proposedDeadline: '',
    proposedNote: '',
    followUpCycleCount: 0,
    assigneeNotes: '4 of 6 directorate ToRs reviewed and standardized.',
    deadlineHistory: [
      {
        id: 'hist-10',
        date: '2026-12-11 18:00',
        action: 'Initial Assignment',
        actor: 'Simeon Adeyemi (CEO)',
        oldDeadline: null,
        newDeadline: '2026-12-21',
        note: 'Direct mandate from Managing Director.',
      },
    ],
  },
];

const taskService = {
  getUsers: () => INITIAL_USERS,
  getInitialTasks: () => {
    try {
      const saved = sessionStorage.getItem('silabs_tasks_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Error reading tasks from sessionStorage', e);
    }
    return INITIAL_TASKS;
  },
  saveTasks: (tasks) => {
    try {
      sessionStorage.setItem('silabs_tasks_v1', JSON.stringify(tasks));
    } catch (e) {
      console.error('Error saving tasks to sessionStorage', e);
    }
  },
  resetDemoData: () => {
    sessionStorage.setItem('silabs_tasks_v1', JSON.stringify(INITIAL_TASKS));
    return INITIAL_TASKS;
  },
};

// ============================================================================
// 3. AUTHENTICATION & ROUTING CONTEXTS
// ============================================================================

const AuthContext = createContext(null);
const RouterContext = createContext(null);

function formatNow() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}`;
}

function getDefaultRouteForRole(role) {
  switch (role) {
    case ROLES.CEO:
      return '/executive-reports';
    case ROLES.COO:
      return '/executive-reports';
    case ROLES.EXECUTIVE:
      return '/dashboard';
    case ROLES.STAFF:
    default:
      return '/my-tasks';
  }
}

const ROUTE_PERMISSIONS = {
  '/executive-reports': [ROLES.CEO, ROLES.COO],
  '/deadline-followups': [ROLES.CEO, ROLES.COO],
  '/dashboard': [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE],
  '/my-tasks': [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE, ROLES.STAFF],
  '/assign-task': [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE],
};

function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('silabs_auth_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = (identifier, password) => {
    const cleanId = identifier.trim().toLowerCase();
    const matchedUser = INITIAL_USERS.find(
      (u) =>
        (u.staffId.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId) &&
        u.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        message: 'Invalid Staff ID / Corporate Email or Password. Please verify your credentials.',
      };
    }

    const { password: _omitted, ...safeUser } = matchedUser;
    sessionStorage.setItem('silabs_auth_user', JSON.stringify(safeUser));
    setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  };

  const logout = () => {
    sessionStorage.removeItem('silabs_auth_user');
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, users: INITIAL_USERS }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

function RouterProvider({ children }) {
  const { currentUser } = useAuth();
  const [currentPath, setCurrentPath] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || '/login';
  });
  const [accessBanner, setAccessBanner] = useState('');

  const navigate = (path, options = {}) => {
    const targetPath = path.startsWith('/') ? path : `/${path}`;
    if (options.banner) {
      setAccessBanner(options.banner);
    } else if (!options.keepBanner) {
      setAccessBanner('');
    }
    window.location.hash = targetPath;
    setCurrentPath(targetPath);
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') || '/login';
      setCurrentPath(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!currentUser) {
      if (currentPath !== '/login') {
        navigate('/login', {
          banner: 'Authentication required. Please sign in with your Silabs credentials.',
        });
      }
      return;
    }

    if (currentPath === '/login' || currentPath === '/') {
      navigate(getDefaultRouteForRole(currentUser.role), { keepBanner: true });
      return;
    }

    const allowedRoles = ROUTE_PERMISSIONS[currentPath];
    if (!allowedRoles) {
      navigate(getDefaultRouteForRole(currentUser.role));
      return;
    }

    if (!allowedRoles.includes(currentUser.role)) {
      navigate(getDefaultRouteForRole(currentUser.role), {
        banner: `Access Restricted: Your role (${currentUser.title}) is not authorized to view ${currentPath}.`,
      });
    }
  }, [currentUser, currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, navigate, accessBanner, setAccessBanner }}>
      {children}
    </RouterContext.Provider>
  );
}

function useRouter() {
  return useContext(RouterContext);
}

// ============================================================================
// 4. REUSABLE UI COMPONENTS
// ============================================================================

function StrictProgressBar({ status, percentage, label, showPercentLabel = true, heightClass = 'h-3' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG[TASK_STATUS.NOT_YET_ATTENDED];
  const safePercent = Math.max(0, Math.min(100, Math.round(Number(percentage) || 0)));

  return (
    <div className="w-full">
      {(label || showPercentLabel) && (
        <div className="flex items-center justify-between text-xs font-medium mb-1.5">
          <span className="text-slate-700 truncate pr-2">{label || config.label}</span>
          <span
            className="font-bold tabular-nums px-1.5 py-0.5 rounded text-[11px]"
            style={{ color: config.hex, backgroundColor: `${config.hex}14` }}
          >
            {safePercent}%
          </span>
        </div>
      )}
      <div className={`w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/80 ${heightClass}`}>
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${safePercent}%`,
            backgroundColor: config.hex,
            minWidth: safePercent > 0 ? '6px' : '0px',
          }}
          role="progressbar"
          aria-valuenow={safePercent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG[TASK_STATUS.NOT_YET_ATTENDED];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.badgeClass}`}
    >
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: config.hex }} />
      {config.label}
    </span>
  );
}

function ColorLegendBar() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
        <Icon name="layers" className="w-4 h-4 text-blue-700" />
        <span>Progress Indicator Color Standard:</span>
      </div>
      <div className="flex flex-wrap items-center gap-4 text-xs">
        {Object.values(TASK_STATUS).map((statusKey) => {
          const cfg = STATUS_CONFIG[statusKey];
          return (
            <div key={statusKey} className="flex items-center gap-1.5 font-medium text-slate-700">
              <span
                className="w-3 h-3 rounded-xs inline-block shrink-0"
                style={{ backgroundColor: cfg.hex }}
              />
              <span>{cfg.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SilabsLogo({ darkText = true }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-700 to-blue-600 flex items-center justify-center shadow-sm border border-blue-500/30 shrink-0">
        <svg viewBox="0 0 32 32" className="w-5 h-5 text-white" fill="none">
          <path
            d="M7 10.5C7 8.567 8.567 7 10.5 7H21.5C23.433 7 25 8.567 25 10.5C25 12.433 23.433 14 21.5 14H10.5C8.567 14 7 15.567 7 17.5V21.5C7 23.433 8.567 25 10.5 25H21.5C23.433 25 25 23.433 25 21.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="22.5" cy="10.5" r="2" fill="#93C5FD" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className={`font-bold tracking-tight text-base ${darkText ? 'text-slate-900' : 'text-white'}`}>
          SILABS <span className="text-blue-600 font-extrabold">&amp; CO</span>
        </div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Accountability Portal
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. PAGE 1: PASSWORD LOGIN PAGE (/login)
// ============================================================================

function LoginPage() {
  const { login, users } = useAuth();
  const { navigate, accessBanner, setAccessBanner } = useRouter();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showCredentialsHelper, setShowCredentialsHelper] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setAccessBanner('');

    if (!identifier.trim() || !password.trim()) {
      setError('Please enter both your Staff ID / Email and Password.');
      return;
    }

    const res = login(identifier, password);
    if (!res.success) {
      setError(res.message);
      return;
    }

    navigate(getDefaultRouteForRole(res.user.role));
  };

  const quickFill = (user) => {
    setIdentifier(user.staffId);
    setPassword(user.password);
    setError('');
  };

  const quickLogin = (user) => {
    setError('');
    setAccessBanner('');
    const res = login(user.staffId, user.password);
    if (res.success) {
      navigate(getDefaultRouteForRole(res.user.role));
    }
  };

  const groupedCredentials = [
    {
      group: 'Executive Leadership (Full Company Reports & COO Follow-Up)',
      items: users.filter((u) => u.role === ROLES.CEO || u.role === ROLES.COO),
    },
    {
      group: 'Department Directors / Executives (Personal Dashboard & Task Assignment)',
      items: users.filter((u) => u.role === ROLES.EXECUTIVE),
    },
    {
      group: 'Non-Executive Staff (Assigned Tasks Workspace Only)',
      items: users.filter((u) => u.role === ROLES.STAFF),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <SilabsLogo />
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">
            <Icon name="shield" className="w-3.5 h-3.5 text-blue-700" />
            <span>Silabs and Co Technologies Ltd • Internal Governance System</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 lg:py-12">
        {accessBanner && (
          <div className="mb-6 bg-amber-50 border border-amber-300 text-amber-900 px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5">
              <Icon name="lock" className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{accessBanner}</span>
            </div>
            <button
              onClick={() => setAccessBanner('')}
              className="text-amber-700 hover:text-amber-900 p-1"
              aria-label="Dismiss notice"
            >
              <Icon name="x" className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold mb-3">
                <Icon name="lock" className="w-3.5 h-3.5" />
                <span>Restricted Corporate Access</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Staff &amp; Executive Sign In
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Authenticate with your Silabs Staff ID or corporate email to access your workspace.
              </p>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2.5">
                <Icon name="alertCircle" className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Staff ID or Corporate Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. SLB-001 or simeon@silabs.com.ng"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <Icon name={showPassword ? 'eyeOff' : 'eye'} className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign In to Portal</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Route: /login</span>
              <span>Session Protected</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setShowCredentialsHelper(!showCredentialsHelper)}
              className="w-full px-6 py-4 bg-blue-50/70 border-b border-slate-200 flex items-center justify-between text-left cursor-pointer hover:bg-blue-50 transition"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center shrink-0">
                  <Icon name="key" className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Test Credentials Directory (Prototype Quick-Access)
                  </h2>
                  <p className="text-xs text-slate-600">
                    Click &ldquo;Fill&rdquo; to populate login fields or &ldquo;Instant Login&rdquo; to test role permissions
                  </p>
                </div>
              </div>
              <Icon
                name={showCredentialsHelper ? 'chevronUp' : 'chevronDown'}
                className="w-5 h-5 text-slate-600 shrink-0"
              />
            </button>

            {showCredentialsHelper && (
              <div className="p-5 sm:p-6 space-y-5 max-h-[540px] overflow-y-auto">
                {groupedCredentials.map((section) => (
                  <div key={section.group}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-2.5">
                      {section.group}
                    </h3>
                    <div className="space-y-2">
                      {section.items.map((u) => (
                        <div
                          key={u.id}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-blue-50/40 hover:border-blue-200 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-sm text-slate-900">{u.name}</span>
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                                {u.role}
                              </span>
                            </div>
                            <div className="text-xs text-slate-600 mt-0.5">{u.title}</div>
                            <div className="text-[11px] font-mono text-slate-500 mt-1">
                              ID: <strong className="text-slate-800">{u.staffId}</strong> • Email:{' '}
                              <strong className="text-slate-800">{u.email}</strong> • Pass:{' '}
                              <strong className="text-blue-700">{u.password}</strong>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => quickFill(u)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                            >
                              Fill
                            </button>
                            <button
                              type="button"
                              onClick={() => quickLogin(u)}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 text-white hover:bg-blue-800 transition cursor-pointer"
                            >
                              Instant Login
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Silabs and Co Technologies Ltd (silabs.com.ng) • Technologia Omnibus
      </footer>
    </div>
  );
}
