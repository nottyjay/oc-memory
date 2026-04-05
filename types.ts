export type TaskStatus = 'pending' | 'in_progress' | 'completed'

export interface Task {
  description: string
  status: TaskStatus
  files: string[]
  dependencies?: string[]
  lastUpdate?: string
}

export interface TaskSummary {
  total: number
  completed: number
  in_progress: number
  pending: number
}

export interface QueryResult {
  summary?: string
  tasks: Task[]
  count?: TaskSummary
}
