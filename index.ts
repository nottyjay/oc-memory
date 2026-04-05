import type { Plugin } from '@opencode-ai/plugin'
import { TASK_MEMORY_PROMPT } from './prompts'

const plugin: Plugin = async (input) => {
  return {
    "experimental.session.compacting": async (input, output) => {
      output.context.push(TASK_MEMORY_PROMPT)
    }
  }
}

export default plugin
