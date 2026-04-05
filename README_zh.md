# OpenCode 会话记忆插件

一个为 OpenCode 提供持久化任务记忆的插件，通过在会话压缩期间提取、跟踪和格式化任务来保持跨会话的任务状态。

## 概述

会话记忆插件在会话压缩期间自动从对话摘要中提取任务，并跨会话维护其状态。这确保了在多会话项目中工作的连续性和上下文保持。

### 主要特性

- **自动任务提取**：在压缩期间从会话摘要中解析任务
- **状态跟踪**：跟踪任务状态（pending、in_progress、completed）
- **文件关联**：将文件与任务关联以获得更好的上下文
- **依赖跟踪**：识别并跟踪任务依赖关系
- **多种查询格式**：支持摘要和详细任务视图
- **零配置**：通过会话压缩钩子自动工作

## 安装

### 给人看的

复制下面内容到Opencode中，它将自动开始安装
> Install and configure oc-memory by following the instructions here:
> https://raw.githubusercontent.com/nottyjay/oc-memory/refs/heads/master/install.md

## 使用方法

### 自动行为

该插件在会话压缩期间自动运行。当会话被压缩时，它会：

1. **提取任务** 从对话摘要中
2. **格式化任务** 为结构化摘要
3. **记录活动任务** 在技能和工具执行期间

示例压缩输出：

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

## 任务格式

该插件期望摘要中的任务采用特定格式：

### 活动任务部分

```markdown
### Active Tasks
- [in_progress] Task description here
  - Related files: file1.ts, file2.ts
  - Dependencies: depends on another task

- [pending] Another task
  - Related files: file3.ts
```

### 已完成任务部分

```markdown
### Completed Tasks
- [completed] Finished task description
  - Modified files: file1.ts, file2.ts
```

### 状态值

- `pending` - 任务尚未开始
- `in_progress` - 任务正在进行中
- `completed` - 任务已完成

### 任务属性

| 属性 | 必需 | 描述 |
|----------|----------|-------------|
| description | 是 | 人类可读的任务描述 |
| status | 是 | 当前任务状态 |
| files | 否 | 关联的文件路径 |
| dependencies | 否 | 相关任务名称 |

