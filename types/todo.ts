export interface Todo {
  id: string;
  title: string;
  description?: string;
  date: string; // ISO date or "TBD"
  time?: string; // "HH:MM" or "HH:MM-HH:MM" or "TBD"
  location?: string;
  type: 'presentation' | 'lecture' | 'work' | 'meeting' | 'recurring' | 'other';
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'completed' | 'incomplete_info';
  recurrence?: 'daily' | 'weekly' | 'monthly' | 'none';
  isRecurring: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ParsedSchedule {
  todos: Todo[];
  conflicts: Conflict[];
  incompleteInfos: IncompleteInfo[];
}

export interface Conflict {
  todoIds: string[];
  message: string;
}

export interface IncompleteInfo {
  todoId: string;
  missingFields: string[];
  suggestion?: string;
}

