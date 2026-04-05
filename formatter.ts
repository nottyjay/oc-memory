import type { Task, TaskSummary, QueryResult } from './types'

export function formatTasks(tasks: Task[], format: 'summary' | 'detailed' = 'summary'): string {
  if (format === 'summary') {
    return generateSummary(tasks)
  }
  return generateDetailed(tasks)
}

function generateSummary(tasks: Task[]): string {
  const summary = calculateSummary(tasks)
  
  let output = `Task Summary:
- ${summary.in_progress} tasks in progress
- ${summary.completed} tasks completed
- ${summary.pending} tasks pending\n\n`
  
  const activeTasks = tasks.filter(t => t.status !== 'completed')
  if (activeTasks.length > 0) {
    output += `Active Tasks:\n`
    for (const task of activeTasks) {
      output += `- [${task.status}] ${task.description}\n`
      if (task.files.length > 0) {
        output += `  - Files: ${task.files.join(', ')}\n`
      }
    }
  }
  
  const completedTasks = tasks.filter(t => t.status === 'completed')
  if (completedTasks.length > 0) {
    output += `\nCompleted Tasks:\n`
    for (const task of completedTasks) {
      output += `- [completed] ${task.description}\n`
      if (task.files.length > 0) {
        output += `  - Files: ${task.files.join(', ')}\n`
      }
    }
  }
  
  return output
}

function generateDetailed(tasks: Task[]): string {
  let output = `Detailed Task List:\n\n`
  
  for (const task of tasks) {
    output += `[${task.status.toUpperCase()}] ${task.description}\n`
    if (task.files.length > 0) {
      output += `  Files: ${task.files.join(', ')}\n`
    }
    if (task.dependencies && task.dependencies.length > 0) {
      output += `  Dependencies: ${task.dependencies.join(', ')}\n`
    }
    output += `\n`
  }
  
  return output
}

export function calculateSummary(tasks: Task[]): TaskSummary {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    pending: tasks.filter(t => t.status === 'pending').length
  }
}
