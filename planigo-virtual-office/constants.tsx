
import { Employee, Task, Project } from './types';

// High-fidelity SVG reconstruction of the Planigo logo.
export const PLANIGO_LOGO = `data:image/svg+xml;utf8,<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gradOrange" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:%23FFB800;stop-opacity:1" />
      <stop offset="100%" style="stop-color:%23FF8A00;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="gradBlue" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:%2300D1FF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:%239D00FF;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect x="20" y="20" width="60" height="20" rx="10" fill="url(%23gradOrange)" />
  <rect x="60" y="20" width="20" height="60" rx="10" fill="url(%23gradOrange)" />
  <rect x="12" y="38" width="76" height="24" rx="12" fill="url(%23gradBlue)" transform="rotate(-45 50 50)" />
</svg>`;

export const MOCK_USER: Employee = {
  id: 'u1',
  name: 'Abhiram U',
  role: 'Chief Executive Officer',
  status: 'online',
  avatar: 'https://picsum.photos/seed/ceo-spoton/200/200',
  department: 'Executive Board'
};

export const DEPARTMENTS = [
  'Executive',
  'Operations',
  'Innovation',
  'Development',
  'Design',
  'Product',
  'Finance',
  'Marketing'
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'p1', title: 'Global Expansion Phase 1', description: 'Scaling operations to South East Asia.', department: 'Operations', status: 'in-progress', addedBy: 'Daksh Kumar Shah', priority: 'high' },
  { id: 'p2', title: 'Quantum Sync Engine', description: 'Real-time collaborative state management.', department: 'Innovation', status: 'pending', addedBy: 'Aishwarya Vinod', priority: 'high' },
  { id: 'p3', title: 'Planigo Go Mobile App', description: 'Cross-platform mobile workspace solution.', department: 'Development', status: 'in-progress', addedBy: 'Daniel George Sesil', priority: 'medium' },
  { id: 'p4', title: 'Fiscal Audit 2026', description: 'Annual transparency report.', department: 'Finance', status: 'done', addedBy: 'Rohan', priority: 'medium' },
  { id: 'p5', title: 'Brand Reinvigoration', description: 'New visual identity for 2026.', department: 'Marketing', status: 'pending', addedBy: 'Paul Bobby', priority: 'low' },
];

export const TEAM_MEMBERS: Employee[] = [
  { id: 'e1', name: 'Abhimanyu M', role: 'Chairman', status: 'online', avatar: 'https://picsum.photos/seed/abhimanyu/100/100', department: 'Board' },
  { id: 'e2', name: 'Timothy', role: 'Co-CEO', status: 'meeting', avatar: 'https://picsum.photos/seed/timothy/100/100', department: 'Executive' },
  { id: 'e3', name: 'Rohan', role: 'Chief Financial Officer', status: 'online', avatar: 'https://picsum.photos/seed/rohan/100/100', department: 'Finance' },
  { id: 'e4', name: 'Paul Bobby', role: 'Chief Marketing Officer', status: 'away', avatar: 'https://picsum.photos/seed/paul/100/100', department: 'Marketing' },
  { id: 'e5', name: 'Samarth Guru', role: 'Chief Information Officer', status: 'online', avatar: 'https://picsum.photos/seed/samarth/100/100', department: 'Technology' },
  { id: 'e6', name: 'Anjali Warriar', role: 'Chief Design Officer', status: 'online', avatar: 'https://picsum.photos/seed/anjali/100/100', department: 'Design' },
  { id: 'e7', name: 'Daksh Kumar Shah', role: 'Chief Operating Officer & Head of Growth', status: 'online', avatar: 'https://picsum.photos/seed/daksh/100/100', department: 'Operations' },
  { id: 'e8', name: 'Shariya Syeda', role: 'Chief Product Officer', status: 'meeting', avatar: 'https://picsum.photos/seed/shariya/100/100', department: 'Product' },
  { id: 'e9', name: 'Aishwarya Vinod', role: 'Chief Innovation Officer', status: 'away', avatar: 'https://picsum.photos/seed/aishwarya/100/100', department: 'Innovation' },
  { id: 'e10', name: 'Daniel George Sesil', role: 'Chief Development Officer', status: 'online', avatar: 'https://picsum.photos/seed/daniel/100/100', department: 'Development' },
  { id: 'e11', name: 'Suryanarayan', role: 'Chief Data Officer', status: 'online', avatar: 'https://picsum.photos/seed/surya/100/100', department: 'Data' }
];

export const TASKS: Task[] = [
  { id: 't1', title: 'Review Q3 Roadmap', priority: 'high', status: 'in-progress', dueDate: '2026-02-12' },
  { id: 't2', title: 'Team Sync: Virtual Office Launch', priority: 'medium', status: 'todo', dueDate: '2026-02-18' },
  { id: 't3', title: 'Update HR Policies', priority: 'low', status: 'done', dueDate: '2026-02-25' },
];
