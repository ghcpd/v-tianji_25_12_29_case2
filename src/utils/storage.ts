// Simple localStorage-based persistence
// This should eventually be replaced with a proper backend API

const STORAGE_KEY = 'taskflow_tasks'

export interface StoredTask {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  tags?: string[]
}

export function loadTasks(): StoredTask[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Failed to load tasks from storage:', error)
  }
  return []
}

export function saveTasks(tasks: StoredTask[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Failed to save tasks to storage:', error)
  }
}

// Sync functionality is planned but not implemented
export function syncTasks(): Promise<void> {
  // This would sync with a backend API
  return Promise.resolve()
}

