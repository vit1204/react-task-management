export interface Sprint {
  id: number;
  name: string;
  goal: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserStory {
  id: number;
  title: string;
  description: string;
  sprintId: number;
  statusId: number;
  priorityId: number;
  points: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  isDone: boolean;
  assignee: string;
}
