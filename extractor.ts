import type { Task } from './types'

export function parseTaskSections(content: string): Task[] {
  const tasks: Task[] = []
  
  if (!content) {
    return tasks
  }
  
  const activeTasksMatch = content.match(/### Active Tasks\n([\s\S]*?)(?=\n### |$)/)
  const completedTasksMatch = content.match(/### Completed Tasks\n([\s\S]*?)(?=\n### |$)/)
  
  if (activeTasksMatch) {
    const activeTasks = parseTaskList(activeTasksMatch[1], false)
    tasks.push(...activeTasks)
  }
  
  if (completedTasksMatch) {
    const completedTasks = parseTaskList(completedTasksMatch[1], true)
    tasks.push(...completedTasks)
  }
  
  return tasks
}

function parseTaskList(text: string, isCompleted: boolean): Task[] {
  const tasks: Task[] = []
  const lines = text.split('\n')
  
  for (const line of lines) {
    const taskMatch = line.match(/^- \[(\w+)\] (.+)$/)
    if (taskMatch) {
      const status = taskMatch[1] as Task['status']
      const description = taskMatch[2]
      
      tasks.push({
        description,
        status: isCompleted ? 'completed' : status,
        files: [],
        dependencies: []
      })
    }
    
    const filesMatch = line.match(/^  - (?:Related|Modified) files?: (.+)$/)
    if (filesMatch && tasks.length > 0) {
      const files = filesMatch[1].split(',').map(f => f.trim())
      tasks[tasks.length - 1].files = files
    }
    
    const depsMatch = line.match(/^  - Dependencies?: (.+)$/)
    if (depsMatch && tasks.length > 0) {
      const deps = depsMatch[1].split(',').map(d => d.trim())
      tasks[tasks.length - 1].dependencies = deps
    }
  }
  
  return tasks
}
