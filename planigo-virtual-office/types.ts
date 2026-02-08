
export interface Employee {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'away' | 'meeting' | 'offline';
  avatar: string;
  department: string;
  position?: { x: number; y: number };
}

export interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  dueDate: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  department: string;
  status: 'pending' | 'in-progress' | 'done';
  addedBy: string;
  priority: 'low' | 'medium' | 'high';
}

export interface AuthState {
  isAuthenticated: boolean;
  user: Employee | null;
}

export interface Point {
  x: number;
  y: number;
}
