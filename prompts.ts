export const TASK_MEMORY_PROMPT = `## Task Memory

When summarizing, please track tasks explicitly using this format:

### Active Tasks
For each ongoing or pending task:
- [status: in_progress/pending] Task description
  - Related files: file1.ts, file2.ts
  - Dependencies: depends on task X (if any)

### Completed Tasks  
For each completed task:
- [completed] Task description
  - Modified files: file1.ts, file2.ts

### Task Dependencies
If tasks have dependencies, show the chain:
Task A → Task B → Task C

This information will help future sessions understand what work has been done and what remains.`
