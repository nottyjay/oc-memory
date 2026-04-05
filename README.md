# Session Memory Plugin for OpenCode

[简体中文](./README_zh.md)

A plugin that provides persistent task memory for OpenCode by extracting, tracking, and formatting tasks during session compression to maintain task state across sessions.

## Overview

The Session Memory Plugin automatically extracts tasks from conversation summaries during session compression and maintains their state across sessions. This ensures continuity and context preservation when working on multi-session projects.

### Key Features

- **Automatic Task Extraction**: Parses tasks from session summaries during compression
- **Status Tracking**: Tracks task status (pending, in_progress, completed)
- **File Association**: Associates files with tasks for better context
- **Dependency Tracking**: Identifies and tracks task dependencies
- **Multiple Query Formats**: Supports summary and detailed task views
- **Zero Configuration**: Works automatically with session compression hooks

## Installation

### For Humans

Copy and paste the following content into OpenCode, and it will automatically start the installation:

> Install and configure oc-memory by following the instructions here:
> https://raw.githubusercontent.com/nottyjay/oc-memory/refs/heads/master/install.md

## Usage

### Automatic Behavior

The plugin operates automatically during session compression. When a session is compressed, it:

1. **Extracts tasks** from conversation summaries
2. **Formats tasks** into a structured summary
3. **Logs active tasks** during skill and tool execution

Example compression output:

```
[session-memory] Task summary for compression:
 Task Summary:
 - 2 tasks in progress
 - 5 tasks completed
 - 1 task pending

 Active Tasks:
 - [in_progress] Implement user authentication
   - Files: src/auth.ts, src/middleware.ts
 - [pending] Add unit tests for auth module
   - Files: tests/auth.test.ts
```

## Task Format

The plugin expects tasks in a specific format within summaries:

### Active Tasks Section

```markdown
### Active Tasks
- [in_progress] Task description here
  - Related files: file1.ts, file2.ts
  - Dependencies: depends on another task

- [pending] Another task
  - Related files: file3.ts
```

### Completed Tasks Section

```markdown
### Completed Tasks
- [completed] Finished task description
  - Modified files: file1.ts, file2.ts
```

### Status Values

- `pending` - Task not yet started
- `in_progress` - Task currently being worked on
- `completed` - Task finished

### Task Properties

| Property | Required | Description |
|----------|----------|-------------|
| description | Yes | Human-readable task description |
| status | Yes | Current task status |
| files | No | Associated file paths |
| dependencies | No | Related task names |
