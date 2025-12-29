export interface Task {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  priority: 'low' | 'medium' | 'high'
  dueDate?: string
  tags?: string[]
}

export type FilterType = 'all' | 'active' | 'completed'

