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
// ============================================================================
// 6. TASK CARD & DEADLINE REVISION HISTORY COMPONENT
// ============================================================================

function TaskRecordCard({
  task,
  users,
  currentUser,
  onAcknowledge,
  onUpdateStatusAndNote,
  showAssigneeBadge = true,
  allowInteractiveEdit = false,
}) {
  const [expandedHistory, setExpandedHistory] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(task.status);
  const [progressInput, setProgressInput] = useState(task.progressPercent);
  const [noteInput, setNoteInput] = useState(task.assigneeNotes || '');
  const [proposedDeadlineInput, setProposedDeadlineInput] = useState(task.proposedDeadline || '');
  const [proposedReasonInput, setProposedReasonInput] = useState(task.proposedNote || '');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    setSelectedStatus(task.status);
    setProgressInput(task.progressPercent);
    setNoteInput(task.assigneeNotes || '');
    setProposedDeadlineInput(task.proposedDeadline || '');
    setProposedReasonInput(task.proposedNote || '');
  }, [task]);

  const assignedBy = users.find((u) => u.id === task.assignedById);
  const assignedTo = users.find((u) => u.id === task.assignedToId);
  const canInteract = allowInteractiveEdit && currentUser?.id === task.assignedToId;

  const handleStatusChange = (newStatus) => {
    setSelectedStatus(newStatus);
    setValidationError('');
    if (newStatus === TASK_STATUS.COMPLETED) {
      setProgressInput(100);
    } else if (newStatus === TASK_STATUS.NOT_YET_ATTENDED) {
      setProgressInput(0);
    } else if (newStatus === TASK_STATUS.IN_PROGRESS && progressInput === 0) {
      setProgressInput(45);
    } else if (newStatus === TASK_STATUS.PENDING && progressInput === 100) {
      setProgressInput(50);
    }
  };

  const handleSaveUpdate = (e) => {
    e.preventDefault();
    setValidationError('');

    if (selectedStatus === TASK_STATUS.PENDING) {
      if (!proposedDeadlineInput) {
        setValidationError(
          'A Proposed New Deadline is required whenever a task is marked Pending so the COO can follow up.'
        );
        return;
      }
      if (!proposedReasonInput.trim()) {
        setValidationError(
          'Please provide a clear reason/blocker note explaining the proposed deadline extension.'
        );
        return;
      }
    }

    onUpdateStatusAndNote(task.id, {
      status: selectedStatus,
      progressPercent:
        selectedStatus === TASK_STATUS.COMPLETED
          ? 100
          : selectedStatus === TASK_STATUS.NOT_YET_ATTENDED
          ? 0
          : Number(progressInput),
      assigneeNotes: noteInput.trim(),
      proposedDeadline: selectedStatus === TASK_STATUS.PENDING ? proposedDeadlineInput : '',
      proposedNote: selectedStatus === TASK_STATUS.PENDING ? proposedReasonInput.trim() : '',
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-blue-200 transition">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
              {task.id}
            </span>
            <StatusBadge status={task.status} />

            {task.acknowledged ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                <Icon name="userCheck" className="w-3.5 h-3.5 text-emerald-600" />
                <span>Acknowledged ({task.acknowledgedAt})</span>
              </span>
            ) : canInteract ? (
              <button
                type="button"
                onClick={() => onAcknowledge(task.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white shadow-xs transition cursor-pointer"
              >
                <Icon name="check" className="w-3.5 h-3.5" />
                <span>Acknowledge Task</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                <Icon name="clock" className="w-3.5 h-3.5 text-amber-600" />
                <span>Awaiting Acknowledgment</span>
              </span>
            )}

            {(task.status === TASK_STATUS.PENDING || task.flaggedForCOO) && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-300">
                <Icon name="alertTriangle" className="w-3.5 h-3.5 text-purple-700" />
                <span>Flagged for COO Follow-Up</span>
              </span>
            )}
          </div>

          <h3 className="text-base font-bold text-slate-900 leading-snug">{task.title}</h3>
        </div>

        <div className="flex sm:items-center gap-3 shrink-0 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2">
          <Icon name="calendar" className="w-4 h-4 text-blue-700 shrink-0" />
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Active Deadline
            </div>
            <div className="text-sm font-bold text-slate-900">{task.deadline}</div>
          </div>
          {task.proposedDeadline && task.status === TASK_STATUS.PENDING && (
            <div className="pl-3 border-l border-slate-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-purple-700">
                Proposed New
              </div>
              <div className="text-sm font-bold text-purple-800">{task.proposedDeadline}</div>
            </div>
          )}
        </div>
      </div>

      <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Assigned By
            </span>
            <span className="font-bold text-slate-900 text-sm">{assignedBy?.name || 'Unknown'}</span>
            <span className="text-slate-600 block">
              {assignedBy?.title} • {assignedBy?.department}
            </span>
          </div>

          {showAssigneeBadge && (
            <div className="p-2.5 rounded-xl bg-blue-50/50 border border-blue-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
                Assigned To
              </span>
              <span className="font-bold text-slate-900 text-sm">{assignedTo?.name || 'Unknown'}</span>
              <span className="text-slate-600 block">
                {assignedTo?.title} • {assignedTo?.department}
              </span>
            </div>
          )}
        </div>

        <div className="md:col-span-7 flex flex-col justify-between space-y-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Issue / Task Details
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{task.issueDetails}</p>
          </div>

          {task.assigneeNotes && (
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="font-bold text-slate-800">Latest Execution Log: </span>
              <span className="text-slate-700">{task.assigneeNotes}</span>
            </div>
          )}

          {task.status === TASK_STATUS.PENDING && task.proposedNote && (
            <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-900">
              <span className="font-bold">Pending Extension Justification: </span>
              <span>{task.proposedNote}</span>
            </div>
          )}
        </div>
      </div>

      <div className="pt-2 pb-3">
        <StrictProgressBar
          status={task.status}
          percentage={task.progressPercent}
          label={`Execution Progress (${task.status})`}
        />
      </div>

      {canInteract && isEditing && (
        <form
          onSubmit={handleSaveUpdate}
          className="mt-3 p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900">Update Task Progress &amp; Status</h4>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setValidationError('');
              }}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>

          {validationError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2">
              <Icon name="alertCircle" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Progress Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 font-medium focus:ring-2 focus:ring-blue-600"
              >
                {Object.values(TASK_STATUS).map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Completion Percentage ({progressInput}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                disabled={
                  selectedStatus === TASK_STATUS.COMPLETED ||
                  selectedStatus === TASK_STATUS.NOT_YET_ATTENDED
                }
                value={progressInput}
                onChange={(e) => setProgressInput(Number(e.target.value))}
                className="w-full accent-blue-700 mt-2"
              />
            </div>
          </div>

          {selectedStatus === TASK_STATUS.PENDING && (
            <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
                <Icon name="alertTriangle" className="w-4 h-4 text-purple-700" />
                <span>
                  Pending Escalation: Propose a New Deadline (Routes automatically to COO Follow-Up)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-purple-900 mb-1">
                    Proposed New Deadline *
                  </label>
                  <input
                    type="date"
                    value={proposedDeadlineInput}
                    onChange={(e) => setProposedDeadlineInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-purple-300 bg-white text-sm text-slate-900"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-purple-900 mb-1">
                    Reason / Blocker Details for COO Review *
                  </label>
                  <input
                    type="text"
                    value={proposedReasonInput}
                    onChange={(e) => setProposedReasonInput(e.target.value)}
                    placeholder="Explain blocker and why the new deadline is needed..."
                    className="w-full px-3 py-2 rounded-lg border border-purple-300 bg-white text-sm text-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Execution / Issue Notes
            </label>
            <textarea
              rows={2}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Log work accomplished, dependencies, or technical notes..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
            >
              Save Progress Update
            </button>
          </div>
        </form>
      )}

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpandedHistory(!expandedHistory)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition cursor-pointer"
        >
          <Icon name="history" className="w-3.5 h-3.5" />
          <span>
            Deadline Revision History ({task.deadlineHistory?.length || 1}{' '}
            {task.deadlineHistory?.length === 1 ? 'entry' : 'entries'})
          </span>
          <Icon
            name={expandedHistory ? 'chevronUp' : 'chevronDown'}
            className="w-3.5 h-3.5"
          />
        </button>

        {canInteract && !isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            <Icon name="refresh" className="w-3.5 h-3.5" />
            <span>Update Status / Propose Deadline</span>
          </button>
        )}
      </div>

      {expandedHistory && (
        <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
          <div className="text-xs font-bold text-slate-800">Audit Trail &amp; Deadline Revisions</div>
          <div className="space-y-2">
            {(task.deadlineHistory || []).map((entry) => (
              <div
                key={entry.id}
                className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-bold text-slate-900">{entry.action}</span>{' '}
                  <span className="text-slate-500">by {entry.actor}</span>
                  {entry.note && <p className="text-slate-600 mt-0.5">{entry.note}</p>}
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono font-semibold text-blue-800">
                    {entry.oldDeadline ? `${entry.oldDeadline} → ${entry.newDeadline}` : `Due: ${entry.newDeadline}`}
                  </div>
                  <div className="text-[11px] text-slate-400">{entry.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 7. PAGE 2: EXECUTIVE OVERVIEW & COMPANY REPORTS (/executive-reports)
// ============================================================================

function ExecutiveReportsPage({ tasks, users }) {
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) => t.status === TASK_STATUS.COMPLETED).length;
  const inProgressCount = tasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS).length;
  const pendingCount = tasks.filter((t) => t.status === TASK_STATUS.PENDING).length;
  const notAttendedCount = tasks.filter((t) => t.status === TASK_STATUS.NOT_YET_ATTENDED).length;

  const pendingOrInProgressCount = pendingCount + inProgressCount;
  const notCompletedCount = totalTasks - completedCount;

  const pct = (part, whole) => (whole === 0 ? 0 : Math.round((part / whole) * 100));

  const executives = users.filter(
    (u) => u.role === ROLES.CEO || u.role === ROLES.COO || u.role === ROLES.EXECUTIVE
  );

  const executiveBreakdown = executives.map((exec) => {
    const assignedToExec = tasks.filter((t) => t.assignedToId === exec.id);
    const assignedByExec = tasks.filter((t) => t.assignedById === exec.id);

    const execPending = assignedToExec.filter((t) => t.status === TASK_STATUS.PENDING).length;
    const execInProgress = assignedToExec.filter((t) => t.status === TASK_STATUS.IN_PROGRESS).length;
    const execCompleted = assignedToExec.filter((t) => t.status === TASK_STATUS.COMPLETED).length;
    const execNotAttended = assignedToExec.filter(
      (t) => t.status === TASK_STATUS.NOT_YET_ATTENDED
    ).length;

    const uniqueCombinedIds = new Set([
      ...assignedToExec.map((t) => t.id),
      ...assignedByExec.map((t) => t.id),
    ]);

    return {
      exec,
      assignedToCount: assignedToExec.length,
      delegatedCount: assignedByExec.length,
      pendingCount: execPending,
      inProgressCount: execInProgress,
      completedCount: execCompleted,
      notAttendedCount: execNotAttended,
      combinedSum: uniqueCombinedIds.size,
      completionRate: pct(execCompleted, assignedToExec.length),
      inProgressRate: pct(execInProgress, assignedToExec.length),
      pendingRate: pct(execPending, assignedToExec.length),
      notAttendedRate: pct(execNotAttended, assignedToExec.length),
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold mb-1.5">
            <Icon name="chart" className="w-3.5 h-3.5" />
            <span>CEO &amp; COO Governance Intelligence • /executive-reports</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Executive Overview &amp; Company Accountability Reports
          </h1>
          <p className="text-sm text-slate-600">
            Company-wide execution telemetry across all directorates and operational units.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-right shrink-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Total Active Company Tasks
          </div>
          <div className="text-2xl font-extrabold text-blue-700 tabular-nums">{totalTasks}</div>
        </div>
      </div>

      <ColorLegendBar />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Report 1
              </span>
              <h2 className="text-lg font-bold text-slate-900">Company Status Summary</h2>
              <p className="text-xs text-slate-600">
                Completed vs. Pending / In Progress &amp; Unattended breakdown across Silabs
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold">
              N = {totalTasks}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-xs font-semibold text-emerald-800">Completed Tasks</div>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                {completedCount}{' '}
                <span className="text-sm font-bold">({pct(completedCount, totalTasks)}%)</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="text-xs font-semibold text-amber-900">Pending / In Progress</div>
              <div className="text-2xl font-extrabold text-amber-700 mt-1">
                {pendingOrInProgressCount}{' '}
                <span className="text-sm font-bold">
                  ({pct(pendingOrInProgressCount, totalTasks)}%)
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-1">
            <StrictProgressBar
              status={TASK_STATUS.COMPLETED}
              percentage={pct(completedCount, totalTasks)}
              label={`Completed (${completedCount} of ${totalTasks} tasks)`}
            />
            <StrictProgressBar
              status={TASK_STATUS.IN_PROGRESS}
              percentage={pct(inProgressCount, totalTasks)}
              label={`In Progress (${inProgressCount} of ${totalTasks} tasks)`}
            />
            <StrictProgressBar
              status={TASK_STATUS.PENDING}
              percentage={pct(pendingCount, totalTasks)}
              label={`Pending / Awaiting COO Follow-Up (${pendingCount} of ${totalTasks} tasks)`}
            />
            <StrictProgressBar
              status={TASK_STATUS.NOT_YET_ATTENDED}
              percentage={pct(notAttendedCount, totalTasks)}
              label={`Not Yet Attended To (${notAttendedCount} of ${totalTasks} tasks)`}
            />
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Report 3
                </span>
                <h2 className="text-lg font-bold text-slate-900">Company Completion Ratio</h2>
                <p className="text-xs text-slate-600">
                  Binary organizational output: Total Completed vs. Total Not Completed
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-xs font-bold">
                Target: 100%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Completed
                </div>
                <div className="text-3xl font-extrabold text-emerald-700 mt-1">
                  {pct(completedCount, totalTasks)}%
                </div>
                <div className="text-xs text-emerald-800 mt-1">
                  {completedCount} tasks delivered
                </div>
              </div>

              <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                <div className="text-xs font-bold uppercase tracking-wider text-red-800">
                  Not Completed
                </div>
                <div className="text-3xl font-extrabold text-red-700 mt-1">
                  {pct(notCompletedCount, totalTasks)}%
                </div>
                <div className="text-xs text-red-800 mt-1">
                  {notCompletedCount} tasks outstanding
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <StrictProgressBar
                status={TASK_STATUS.COMPLETED}
                percentage={pct(completedCount, totalTasks)}
                label={`Completed Tasks (${completedCount}/${totalTasks})`}
                heightClass="h-4"
              />
              <StrictProgressBar
                status={TASK_STATUS.NOT_YET_ATTENDED}
                percentage={pct(notCompletedCount, totalTasks)}
                label={`Not Completed Tasks — In Progress, Pending & Unattended (${notCompletedCount}/${totalTasks})`}
                heightClass="h-4"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
            <strong>Executive Governance Note:</strong> Any directorate with outstanding{' '}
            <span className="font-semibold text-purple-700">Pending</span> tasks requires COO
            deadline intervention before weekly executive review.
          </div>
        </section>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Report 2</span>
            <h2 className="text-lg font-bold text-slate-900">
              Executive Breakdown &amp; Directorate Accountability Matrix
            </h2>
            <p className="text-xs text-slate-600">
              Tasks assigned to each executive, tasks executed/delegated, Pending count, In Progress
              count, Completed count, and combined sum altogether.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[880px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <th className="py-3 px-4 rounded-tl-xl">Executive &amp; Directorate</th>
                <th className="py-3 px-3 text-center">Assigned To Exec</th>
                <th className="py-3 px-3 text-center">Delegated Out</th>
                <th className="py-3 px-3 text-center text-purple-700">Pending</th>
                <th className="py-3 px-3 text-center text-amber-700">In Progress</th>
                <th className="py-3 px-3 text-center text-emerald-700">Completed</th>
                <th className="py-3 px-3 text-center bg-blue-50/70 text-blue-900">
                  Combined Sum
                </th>
                <th className="py-3 px-4 w-64 rounded-tr-xl">Execution Progress Bars</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {executiveBreakdown.map((row) => (
                <tr key={row.exec.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-900">{row.exec.name}</div>
                    <div className="text-xs text-slate-600">{row.exec.title}</div>
                    <div className="text-[11px] text-blue-700 font-medium">
                      {row.exec.department}
                    </div>
                  </td>

                  <td className="py-4 px-3 text-center font-bold text-slate-800">
                    {row.assignedToCount}
                  </td>

                  <td className="py-4 px-3 text-center font-semibold text-slate-600">
                    {row.delegatedCount}
                  </td>

                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                      {row.pendingCount}
                    </span>
                  </td>

                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-full text-xs font-bold bg-yellow-50 text-yellow-800 border border-yellow-300">
                      {row.inProgressCount}
                    </span>
                  </td>

                  <td className="py-4 px-3 text-center">
                    <span className="inline-flex items-center justify-center min-w-[28px] px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {row.completedCount}
                    </span>
                  </td>

                  <td className="py-4 px-3 text-center bg-blue-50/40">
                    <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-extrabold bg-blue-700 text-white">
                      {row.combinedSum}
                    </span>
                  </td>

                  <td className="py-4 px-4 space-y-2">
                    <StrictProgressBar
                      status={TASK_STATUS.COMPLETED}
                      percentage={row.completionRate}
                      label="Completed"
                      heightClass="h-2"
                    />
                    <StrictProgressBar
                      status={TASK_STATUS.IN_PROGRESS}
                      percentage={row.inProgressRate}
                      label="In Progress"
                      heightClass="h-2"
                    />
                    <StrictProgressBar
                      status={TASK_STATUS.PENDING}
                      percentage={row.pendingRate}
                      label="Pending"
                      heightClass="h-2"
                    />
                    {row.notAttendedCount > 0 && (
                      <StrictProgressBar
                        status={TASK_STATUS.NOT_YET_ATTENDED}
                        percentage={row.notAttendedRate}
                        label="Not Attended"
                        heightClass="h-2"
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 8. PAGE 3: COO DEADLINE FOLLOW-UP PAGE (/deadline-followups)
// ============================================================================

function DeadlineFollowUpPage({ tasks, users, currentUser, onCOODecision }) {
  const [notesByTask, setNotesByTask] = useState({});
  const [counterDates, setCounterDates] = useState({});
  const [feedbackToast, setFeedbackToast] = useState('');

  const pendingTasks = tasks.filter(
    (t) => t.status === TASK_STATUS.PENDING || t.flaggedForCOO
  );

  const handleAction = (task, decisionType) => {
    const cooNote = (notesByTask[task.id] || '').trim();
    const chosenDate =
      decisionType === 'COUNTER'
        ? counterDates[task.id] || task.proposedDeadline || task.deadline
        : decisionType === 'APPROVE'
        ? task.proposedDeadline || task.deadline
        : task.deadline;

    onCOODecision(task.id, {
      decisionType,
      newDeadline: chosenDate,
      cooNote:
        cooNote ||
        (decisionType === 'APPROVE'
          ? 'Proposed new deadline approved by COO; task returned to active execution.'
          : decisionType === 'COUNTER'
          ? `COO set revised binding deadline to ${chosenDate}.`
          : 'Extension rejected; COO follow-up cycle repeated until blocker is resolved.'),
      actorName: `${currentUser.name} (${currentUser.role})`,
    });

    setNotesByTask((prev) => ({ ...prev, [task.id]: '' }));
    setFeedbackToast(
      decisionType === 'APPROVE'
        ? `Approved new deadline (${chosenDate}) for ${task.id} and moved status to In Progress.`
        : decisionType === 'COUNTER'
        ? `Set revised deadline (${chosenDate}) for ${task.id}.`
        : `Re-cycled COO follow-up loop for ${task.id}.`
    );
    setTimeout(() => setFeedbackToast(''), 4500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 text-purple-800 text-xs font-bold mb-1.5">
            <Icon name="clock" className="w-3.5 h-3.5" />
            <span>COO Escalation &amp; Accountability Loop • /deadline-followups</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            COO Deadline Follow-Up &amp; Extension Queue
          </h1>
          <p className="text-sm text-slate-600">
            Review tasks marked <strong>Pending</strong>, evaluate proposed deadlines, and approve,
            counter-set, or re-cycle follow-ups until resolved.
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl px-4 py-2.5 text-right shrink-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-purple-700">
            Pending Follow-Ups
          </div>
          <div className="text-2xl font-extrabold text-purple-900">{pendingTasks.length}</div>
        </div>
      </div>

      {feedbackToast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <Icon name="checkCircle" className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedbackToast}</span>
        </div>
      )}

      {pendingTasks.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-2">
          <Icon name="checkCircle" className="w-10 h-10 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">All Pending Escalations Resolved</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            There are currently no tasks in Pending status awaiting COO deadline review.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {pendingTasks.map((task) => {
            const assignee = users.find((u) => u.id === task.assignedToId);
            const assigner = users.find((u) => u.id === task.assignedById);

            return (
              <div
                key={task.id}
                className="bg-white border border-purple-200 rounded-2xl p-6 shadow-xs space-y-5"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {task.id}
                      </span>
                      <StatusBadge status={task.status} />
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
                        Follow-Up Cycle #{(task.followUpCycleCount || 0) + 1}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
                    <p className="text-xs text-slate-600">
                      Assignee: <strong className="text-slate-900">{assignee?.name}</strong> (
                      {assignee?.title}) • Assigned By:{' '}
                      <strong className="text-slate-900">{assigner?.name}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3 shrink-0">
                    <div>
                      <div className="text-[10px] font-bold uppercase text-slate-500">
                        Current Deadline
                      </div>
                      <div className="text-sm font-bold text-slate-900">{task.deadline}</div>
                    </div>
                    <Icon name="arrowRight" className="w-4 h-4 text-purple-600" />
                    <div>
                      <div className="text-[10px] font-bold uppercase text-purple-700">
                        Proposed New Deadline
                      </div>
                      <div className="text-sm font-extrabold text-purple-800">
                        {task.proposedDeadline || 'Not Specified'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-7 p-4 rounded-xl bg-purple-50/70 border border-purple-200 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-purple-800">
                      Assignee&apos;s Pending Reason &amp; Proposed Extension Note
                    </div>
                    <p className="text-sm text-slate-800">
                      {task.proposedNote || task.assigneeNotes || 'No detailed justification logged.'}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <StrictProgressBar
                      status={task.status}
                      percentage={task.progressPercent}
                      label="Current Reported Progress"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    COO Follow-Up Action &amp; Resolution Loop
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-4">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Set / Override Deadline Date
                      </label>
                      <input
                        type="date"
                        value={
                          counterDates[task.id] !== undefined
                            ? counterDates[task.id]
                            : task.proposedDeadline || task.deadline
                        }
                        onChange={(e) =>
                          setCounterDates((prev) => ({ ...prev, [task.id]: e.target.value }))
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
                      />
                    </div>

                    <div className="md:col-span-8">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        COO Follow-Up Directive / Note
                      </label>
                      <input
                        type="text"
                        value={notesByTask[task.id] || ''}
                        onChange={(e) =>
                          setNotesByTask((prev) => ({ ...prev, [task.id]: e.target.value }))
                        }
                        placeholder="Enter COO directive, approval condition, or follow-up instruction..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleAction(task, 'APPROVE')}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Icon name="checkCircle" className="w-3.5 h-3.5" />
                      <span>
                        Approve Proposed Deadline ({task.proposedDeadline || task.deadline}) &amp; Resume
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(task, 'COUNTER')}
                      className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Icon name="calendar" className="w-3.5 h-3.5" />
                      <span>Set Custom Revised Deadline</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAction(task, 'RECYCLE')}
                      className="px-4 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Icon name="refresh" className="w-3.5 h-3.5" />
                      <span>Reject &amp; Re-Cycle COO Follow-Up Loop</span>
                    </button>
                  </div>
                </div>

                {task.deadlineHistory?.length > 0 && (
                  <div className="text-xs text-slate-600 space-y-1">
                    <div className="font-bold text-slate-800">Revision Trail:</div>
                    {task.deadlineHistory.map((h) => (
                      <div key={h.id} className="flex flex-wrap justify-between gap-2 py-1 border-b border-slate-100 last:border-0">
                        <span>
                          <strong>{h.action}</strong> ({h.actor}): {h.note}
                        </span>
                        <span className="font-mono text-blue-800">
                          {h.oldDeadline ? `${h.oldDeadline} → ${h.newDeadline}` : h.newDeadline} [{h.date}]
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. PAGE 4: EXECUTIVE TASK DASHBOARD (/dashboard)
// ============================================================================

function ExecutiveDashboardPage({
  tasks,
  users,
  currentUser,
  onAcknowledge,
  onUpdateStatusAndNote,
}) {
  const isTopLeadership = currentUser.role === ROLES.CEO || currentUser.role === ROLES.COO;

  const [selectedExecId, setSelectedExecId] = useState(currentUser.id);
  const [scopeTab, setScopeTab] = useState('ALL_MY_SCOPE');

  useEffect(() => {
    if (!isTopLeadership) {
      setSelectedExecId(currentUser.id);
    }
  }, [currentUser, isTopLeadership]);

  const activeSubjectId = isTopLeadership ? selectedExecId : currentUser.id;
  const activeSubjectUser = users.find((u) => u.id === activeSubjectId) || currentUser;

  const executivesList = users.filter(
    (u) => u.role === ROLES.CEO || u.role === ROLES.COO || u.role === ROLES.EXECUTIVE
  );

  const visibleTasksForSubject = useMemo(() => {
    return tasks.filter(
      (t) => t.assignedToId === activeSubjectId || t.assignedById === activeSubjectId
    );
  }, [tasks, activeSubjectId]);

  const filteredTasks = useMemo(() => {
    if (scopeTab === 'ASSIGNED_TO') {
      return visibleTasksForSubject.filter((t) => t.assignedToId === activeSubjectId);
    }
    if (scopeTab === 'ASSIGNED_BY') {
      return visibleTasksForSubject.filter((t) => t.assignedById === activeSubjectId);
    }
    return visibleTasksForSubject;
  }, [visibleTasksForSubject, scopeTab, activeSubjectId]);

  const totalScoped = visibleTasksForSubject.length;
  const countNotAttended = visibleTasksForSubject.filter(
    (t) => t.status === TASK_STATUS.NOT_YET_ATTENDED
  ).length;
  const countInProgress = visibleTasksForSubject.filter(
    (t) => t.status === TASK_STATUS.IN_PROGRESS
  ).length;
  const countPending = visibleTasksForSubject.filter((t) => t.status === TASK_STATUS.PENDING).length;
  const countCompleted = visibleTasksForSubject.filter(
    (t) => t.status === TASK_STATUS.COMPLETED
  ).length;

  const pct = (n) => (totalScoped === 0 ? 0 : Math.round((n / totalScoped) * 100));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold mb-1.5">
            <Icon name="dashboard" className="w-3.5 h-3.5" />
            <span>Executive Accountability Tracker • /dashboard</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isTopLeadership
              ? `Executive Dashboard — ${activeSubjectUser.name}`
              : 'My Executive Task Dashboard'}
          </h1>
          <p className="text-sm text-slate-600">
            {isTopLeadership
              ? 'CEO/COO Oversight Mode: Inspect task metrics and deliverables across every executive.'
              : 'Strict Privacy Scope: Showing only tasks assigned directly to you and tasks you delegated.'}
          </p>
        </div>

        {isTopLeadership && (
          <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3 shrink-0">
            <Icon name="userCog" className="w-4 h-4 text-blue-700 shrink-0" />
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Inspect Executive Portfolio
              </label>
              <select
                value={selectedExecId}
                onChange={(e) => setSelectedExecId(e.target.value)}
                className="text-sm font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
              >
                {executivesList.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.name} — {ex.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {activeSubjectUser.name} — Personal Task Distribution
            </h2>
            <p className="text-xs text-slate-500">
              {activeSubjectUser.title} • {activeSubjectUser.department}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-100">
            Total Scoped Tasks: {totalScoped}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-red-200 bg-red-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-800">Not Yet Attended To</span>
              <span className="text-lg font-extrabold text-red-700">{countNotAttended}</span>
            </div>
            <StrictProgressBar
              status={TASK_STATUS.NOT_YET_ATTENDED}
              percentage={pct(countNotAttended)}
              label="Share of Portfolio"
            />
          </div>

          <div className="p-4 rounded-xl border border-yellow-300 bg-yellow-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-yellow-900">In Progress</span>
              <span className="text-lg font-extrabold text-yellow-800">{countInProgress}</span>
            </div>
            <StrictProgressBar
              status={TASK_STATUS.IN_PROGRESS}
              percentage={pct(countInProgress)}
              label="Share of Portfolio"
            />
          </div>

          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-800">Pending (COO Loop)</span>
              <span className="text-lg font-extrabold text-purple-700">{countPending}</span>
            </div>
            <StrictProgressBar
              status={TASK_STATUS.PENDING}
              percentage={pct(countPending)}
              label="Share of Portfolio"
            />
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800">Completed</span>
              <span className="text-lg font-extrabold text-emerald-700">{countCompleted}</span>
            </div>
            <StrictProgressBar
              status={TASK_STATUS.COMPLETED}
              percentage={pct(countCompleted)}
              label="Share of Portfolio"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-2xs">
          {[
            { id: 'ALL_MY_SCOPE', label: `All Scoped Tasks (${visibleTasksForSubject.length})` },
            {
              id: 'ASSIGNED_TO',
              label: `Assigned To ${activeSubjectUser.name.split(' ')[0]} (${
                visibleTasksForSubject.filter((t) => t.assignedToId === activeSubjectId).length
              })`,
            },
            {
              id: 'ASSIGNED_BY',
              label: `Assigned By ${activeSubjectUser.name.split(' ')[0]} (${
                visibleTasksForSubject.filter((t) => t.assignedById === activeSubjectId).length
              })`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScopeTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                scopeTab === tab.id
                  ? 'bg-blue-700 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-600">
          No tasks match this filter under {activeSubjectUser.name}&apos;s visibility scope.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskRecordCard
              key={task.id}
              task={task}
              users={users}
              currentUser={currentUser}
              onAcknowledge={onAcknowledge}
              onUpdateStatusAndNote={onUpdateStatusAndNote}
              allowInteractiveEdit={task.assignedToId === currentUser.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. PAGE 5: ASSIGNED TASKS & STAFF WORKSPACE (/my-tasks)
// ============================================================================

function MyTasksWorkspacePage({
  tasks,
  users,
  currentUser,
  onAcknowledge,
  onUpdateStatusAndNote,
}) {
  const [statusFilter, setStatusFilter] = useState('ALL');

  const myTasks = useMemo(
    () => tasks.filter((t) => t.assignedToId === currentUser.id),
    [tasks, currentUser.id]
  );

  const displayedTasks = useMemo(() => {
    if (statusFilter === 'ALL') return myTasks;
    return myTasks.filter((t) => t.status === statusFilter);
  }, [myTasks, statusFilter]);

  const unacknowledgedCount = myTasks.filter((t) => !t.acknowledged).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold mb-1.5">
            <Icon name="checkSquare" className="w-3.5 h-3.5" />
            <span>Execution Workspace • /my-tasks</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">My Assigned Tasks &amp; Deliverables</h1>
          <p className="text-sm text-slate-600">
            Acknowledge incoming assignments, update execution status, log progress notes, or
            propose new deadlines for COO review.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {unacknowledgedCount > 0 && (
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold">
              {unacknowledgedCount} Unacknowledged {unacknowledgedCount === 1 ? 'Task' : 'Tasks'}
            </div>
          )}
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-right">
            <div className="text-[10px] font-bold uppercase text-slate-500">Assigned To Me</div>
            <div className="text-xl font-extrabold text-blue-700">{myTasks.length}</div>
          </div>
        </div>
      </div>

      <ColorLegendBar />

      <div className="flex flex-wrap items-center gap-2">
        {['ALL', ...Object.values(TASK_STATUS)].map((st) => {
          const count =
            st === 'ALL' ? myTasks.length : myTasks.filter((t) => t.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                statusFilter === st
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              {st === 'ALL' ? 'All My Tasks' : st} ({count})
            </button>
          );
        })}
      </div>

      {displayedTasks.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-2">
          <Icon name="checkSquare" className="w-9 h-9 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No Assigned Tasks in This View</h3>
          <p className="text-xs text-slate-500">
            Tasks delegated to {currentUser.name} will appear here for acknowledgment and tracking.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedTasks.map((task) => (
            <TaskRecordCard
              key={task.id}
              task={task}
              users={users}
              currentUser={currentUser}
              onAcknowledge={onAcknowledge}
              onUpdateStatusAndNote={onUpdateStatusAndNote}
              showAssigneeBadge={false}
              allowInteractiveEdit={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. PAGE 6: ASSIGN NEW TASK PAGE (/assign-task)
// ============================================================================

function AssignTaskPage({ users, currentUser, onCreateTask }) {
  const { navigate } = useRouter();

  const assignableRecipients = useMemo(
    () => users.filter((u) => u.id !== currentUser.id),
    [users, currentUser.id]
  );

  const [assignedToId, setAssignedToId] = useState(assignableRecipients[0]?.id || '');
  const [title, setTitle] = useState('');
  const [issueDetails, setIssueDetails] = useState('');
  const [deadline, setDeadline] = useState('2026-12-23');
  const [initialStatus, setInitialStatus] = useState(TASK_STATUS.NOT_YET_ATTENDED);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!assignedToId || !title.trim() || !issueDetails.trim() || !deadline) {
      setError('Please complete all required fields: Assignee, Task Title, Issue Details, and Deadline.');
      return;
    }

    onCreateTask({
      title: title.trim(),
      issueDetails: issueDetails.trim(),
      assignedById: currentUser.id,
      assignedToId,
      deadline,
      status: initialStatus,
    });

    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold mb-1.5">
          <Icon name="plusCircle" className="w-3.5 h-3.5" />
          <span>Task Allocation • /assign-task</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Assign New Deliverable / Task</h1>
        <p className="text-sm text-slate-600">
          Delegate accountable tasks to executives or operational staff with strict deadlines.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
            <Icon name="alertCircle" className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Assigned By (Auto-Filled)
            </label>
            <div className="px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm font-semibold text-slate-800">
              {currentUser.name} ({currentUser.role})
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Assign To (Executive / Staff) *
            </label>
            <select
              value={assignedToId}
              onChange={(e) => setAssignedToId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:ring-2 focus:ring-blue-600"
            >
              {assignableRecipients.map((recipient) => (
                <option key={recipient.id} value={recipient.id}>
                  {recipient.name} — {recipient.title} ({recipient.role})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Task Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Q1 2027 Infrastructure Security Audit & Compliance Report"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Issue / Task Details &amp; Acceptance Criteria *
          </label>
          <textarea
            rows={4}
            value={issueDetails}
            onChange={(e) => setIssueDetails(e.target.value)}
            placeholder="Specify exact deliverables, operational expectations, and verification standards..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Target Deadline *
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Initial Status
            </label>
            <select
              value={initialStatus}
              onChange={(e) => setInitialStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:ring-2 focus:ring-blue-600"
            >
              <option value={TASK_STATUS.NOT_YET_ATTENDED}>Not Yet Attended To (0%)</option>
              <option value={TASK_STATUS.IN_PROGRESS}>In Progress (25%)</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-xs transition inline-flex items-center gap-2 cursor-pointer"
          >
            <Icon name="send" className="w-3.5 h-3.5" />
            <span>Assign Task &amp; Notify Assignee</span>
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 12. PROTECTED LAYOUT & SIDEBAR NAVIGATION SHELL
// ============================================================================

function AppShell({ tasks, children, onResetDemo }) {
  const { currentUser, logout } = useAuth();
  const { currentPath, navigate, accessBanner, setAccessBanner } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingFollowUpCount = tasks.filter(
    (t) => t.status === TASK_STATUS.PENDING || t.flaggedForCOO
  ).length;

  const myUnacknowledgedCount = tasks.filter(
    (t) => t.assignedToId === currentUser.id && !t.acknowledged
  ).length;

  const navItems = useMemo(() => {
    const allItems = [
      {
        path: '/executive-reports',
        label: 'Company Reports',
        iconName: 'chart',
        roles: [ROLES.CEO, ROLES.COO],
      },
      {
        path: '/deadline-followups',
        label: 'COO Follow-Ups',
        iconName: 'clock',
        roles: [ROLES.CEO, ROLES.COO],
        badge: pendingFollowUpCount > 0 ? pendingFollowUpCount : null,
        badgeColor: 'bg-purple-600 text-white',
      },
      {
        path: '/dashboard',
        label: 'Executive Dashboard',
        iconName: 'dashboard',
        roles: [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE],
      },
      {
        path: '/my-tasks',
        label: 'My Assigned Tasks',
        iconName: 'checkSquare',
        roles: [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE, ROLES.STAFF],
        badge: myUnacknowledgedCount > 0 ? myUnacknowledgedCount : null,
        badgeColor: 'bg-blue-600 text-white',
      },
      {
        path: '/assign-task',
        label: 'Assign New Task',
        iconName: 'plusCircle',
        roles: [ROLES.CEO, ROLES.COO, ROLES.EXECUTIVE],
      },
    ];

    return allItems.filter((item) => item.roles.includes(currentUser.role));
  }, [currentUser.role, pendingFollowUpCount, myUnacknowledgedCount]);

  const handleNav = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-68 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
            <SilabsLogo />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <Icon name="x" className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 pt-4 pb-2">
            <div className="px-3 py-2 rounded-xl bg-blue-50/80 border border-blue-100">
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                Active Access Tier
              </div>
              <div className="text-xs font-bold text-slate-900 mt-0.5">{currentUser.role}</div>
            </div>
          </div>

          <nav className="px-3 py-3 space-y-1">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-blue-50/70 hover:text-blue-800'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      name={item.iconName}
                      className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`}
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== null && (
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-white text-blue-800' : item.badgeColor
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200 space-y-2.5">
          <button
            type="button"
            onClick={onResetDemo}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Icon name="refresh" className="w-3.5 h-3.5" />
            <span>Reset Sample Data</span>
          </button>

          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Icon name="logout" className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Open navigation"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>silabs.com.ng{currentPath}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="text-right">
              <div className="text-sm font-bold text-slate-900 leading-tight">
                {currentUser.name}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                {currentUser.title} • {currentUser.department}
              </div>
            </div>

            <div className="w-9 h-9 rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
              {currentUser.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')}
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition cursor-pointer"
            >
              <Icon name="logout" className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {accessBanner && (
            <div className="mb-6 bg-amber-50 border border-amber-300 text-amber-900 px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{accessBanner}</span>
              </div>
              <button
                type="button"
                onClick={() => setAccessBanner('')}
                className="text-amber-700 hover:text-amber-900"
              >
                <Icon name="x" className="w-4 h-4" />
              </button>
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// 13. MAIN APPLICATION ROOT & STATE ORCHESTRATOR
// ============================================================================

function AuthenticatedRouterView() {
  const { currentUser, users } = useAuth();
  const { currentPath } = useRouter();
  const [tasks, setTasks] = useState(() => taskService.getInitialTasks());

  const updateAndPersistTasks = (updater) => {
    setTasks((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      taskService.saveTasks(next);
      return next;
    });
  };

  const handleAcknowledgeTask = (taskId) => {
    const timestamp = formatNow();
    updateAndPersistTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              acknowledged: true,
              acknowledgedAt: timestamp,
            }
          : t
      )
    );
  };

  const handleUpdateStatusAndNote = (taskId, payload) => {
    const timestamp = formatNow();
    updateAndPersistTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const isPending = payload.status === TASK_STATUS.PENDING;
        const newHistoryEntries = [...(t.deadlineHistory || [])];

        if (isPending && payload.proposedDeadline) {
          newHistoryEntries.push({
            id: `hist-${Date.now()}`,
            date: timestamp,
            action: 'New Deadline Proposed by Assignee',
            actor: `${currentUser.name} (${currentUser.title})`,
            oldDeadline: t.deadline,
            newDeadline: payload.proposedDeadline,
            note: payload.proposedNote,
          });
        }

        return {
          ...t,
          status: payload.status,
          progressPercent: payload.progressPercent,
          assigneeNotes: payload.assigneeNotes,
          flaggedForCOO: isPending ? true : false,
          proposedDeadline: isPending ? payload.proposedDeadline : '',
          proposedNote: isPending ? payload.proposedNote : '',
          deadlineHistory: newHistoryEntries,
        };
      })
    );
  };

  const handleCOODecision = (taskId, { decisionType, newDeadline, cooNote, actorName }) => {
    const timestamp = formatNow();
    updateAndPersistTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;

        if (decisionType === 'APPROVE' || decisionType === 'COUNTER') {
          return {
            ...t,
            deadline: newDeadline,
            status: TASK_STATUS.IN_PROGRESS,
            flaggedForCOO: false,
            proposedDeadline: '',
            proposedNote: '',
            followUpCycleCount: (t.followUpCycleCount || 0) + 1,
            deadlineHistory: [
              ...(t.deadlineHistory || []),
              {
                id: `hist-${Date.now()}`,
                date: timestamp,
                action:
                  decisionType === 'APPROVE'
                    ? `COO Approved New Deadline (Cycle #${(t.followUpCycleCount || 0) + 1})`
                    : `COO Set Revised Deadline (Cycle #${(t.followUpCycleCount || 0) + 1})`,
                actor: actorName,
                oldDeadline: t.deadline,
                newDeadline,
                note: cooNote,
              },
            ],
          };
        }

        return {
          ...t,
          status: TASK_STATUS.PENDING,
          flaggedForCOO: true,
          followUpCycleCount: (t.followUpCycleCount || 0) + 1,
          deadlineHistory: [
            ...(t.deadlineHistory || []),
            {
              id: `hist-${Date.now()}`,
              date: timestamp,
              action: `COO Rejected Extension & Re-Cycled Follow-Up (Cycle #${
                (t.followUpCycleCount || 0) + 1
              })`,
              actor: actorName,
              oldDeadline: t.deadline,
              newDeadline: t.deadline,
              note: cooNote,
            },
          ],
        };
      })
    );
  };

  const handleCreateTask = ({ title, issueDetails, assignedById, assignedToId, deadline, status }) => {
    const timestamp = formatNow();
    const newTask = {
      id: `TSK-2026-${String(tasks.length + 1).padStart(3, '0')}`,
      title,
      issueDetails,
      assignedById,
      assignedToId,
      deadline,
      status,
      progressPercent: status === TASK_STATUS.IN_PROGRESS ? 25 : 0,
      acknowledged: false,
      acknowledgedAt: null,
      createdAt: timestamp,
      flaggedForCOO: false,
      proposedDeadline: '',
      proposedNote: '',
      followUpCycleCount: 0,
      assigneeNotes: '',
      deadlineHistory: [
        {
          id: `hist-${Date.now()}`,
          date: timestamp,
          action: 'Initial Assignment',
          actor: `${currentUser.name} (${currentUser.title})`,
          oldDeadline: null,
          newDeadline: deadline,
          note: 'Assigned via Silabs Task & Accountability Portal.',
        },
      ],
    };

    updateAndPersistTasks((prev) => [newTask, ...prev]);
  };

  const handleResetDemo = () => {
    const reset = taskService.resetDemoData();
    setTasks(reset);
  };

  if (!currentUser) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPath) {
      case '/executive-reports':
        if (currentUser.role !== ROLES.CEO && currentUser.role !== ROLES.COO) return null;
        return <ExecutiveReportsPage tasks={tasks} users={users} />;

      case '/deadline-followups':
        if (currentUser.role !== ROLES.CEO && currentUser.role !== ROLES.COO) return null;
        return (
          <DeadlineFollowUpPage
            tasks={tasks}
            users={users}
            currentUser={currentUser}
            onCOODecision={handleCOODecision}
          />
        );

      case '/dashboard':
        if (
          currentUser.role !== ROLES.CEO &&
          currentUser.role !== ROLES.COO &&
          currentUser.role !== ROLES.EXECUTIVE
        ) {
          return null;
        }
        return (
          <ExecutiveDashboardPage
            tasks={tasks}
            users={users}
            currentUser={currentUser}
            onAcknowledge={handleAcknowledgeTask}
            onUpdateStatusAndNote={handleUpdateStatusAndNote}
          />
        );

      case '/assign-task':
        if (
          currentUser.role !== ROLES.CEO &&
          currentUser.role !== ROLES.COO &&
          currentUser.role !== ROLES.EXECUTIVE
        ) {
          return null;
        }
        return (
          <AssignTaskPage
            users={users}
            currentUser={currentUser}
            onCreateTask={handleCreateTask}
          />
        );

      case '/my-tasks':
      default:
        return (
          <MyTasksWorkspacePage
            tasks={tasks}
            users={users}
            currentUser={currentUser}
            onAcknowledge={handleAcknowledgeTask}
            onUpdateStatusAndNote={handleUpdateStatusAndNote}
          />
        );
    }
  };

  return (
    <AppShell tasks={tasks} onResetDemo={handleResetDemo}>
      {renderPage()}
    </AppShell>
  );
}

function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <AuthenticatedRouterView />
      </RouterProvider>
    </AuthProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
