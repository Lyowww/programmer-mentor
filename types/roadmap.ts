export type TaskType = "topic" | "homework";

export interface Task {
  id: string;
  label: string;
  type: TaskType;
}

export interface Week {
  id: string;
  title: string;
  description?: string;
  tasks: Task[];
}

export interface Stage {
  id: string;
  title: string;
  description?: string;
  weeks: Week[];
}

export interface Roadmap {
  stages: Stage[];
}

