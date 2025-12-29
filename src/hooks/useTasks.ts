// Custom hook for task management
// This hook exists but is not currently used in the app
// It's designed for future API integration

import { useState, useEffect } from 'react'
import { Task } from '../types'
import { fetchTasks, createTask, updateTask, deleteTask } from '../utils/api'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const fetchedTasks = await fetchTasks()
      setTasks(fetchedTasks)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  const addTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
    try {
      const newTask = await createTask(task)
      setTasks([...tasks, newTask])
      return newTask
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateTaskById = async (id: string, updates: Partial<Task>) => {
    try {
      const updated = await updateTask(id, updates)
      setTasks(tasks.map(t => t.id === id ? updated : t))
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const removeTask = async (id: string) => {
    try {
      await deleteTask(id)
      setTasks(tasks.filter(t => t.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    tasks,
    loading,
    error,
    addTask,
    updateTask: updateTaskById,
    deleteTask: removeTask,
    refresh: loadTasks,
  }
}

