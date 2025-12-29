// API integration layer - currently mocked
// This should be replaced with actual backend API calls

import { Task } from '../types'

const API_BASE_URL = process.env.VITE_API_URL || 'https://api.taskflow.example.com'

export async function fetchTasks(): Promise<Task[]> {
  // Mock implementation - returns empty array
  // Real implementation would fetch from API
  return new Promise((resolve) => {
    setTimeout(() => resolve([]), 100)
  })
}

export async function createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...task,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      })
    }, 100)
  })
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  // Mock implementation
  throw new Error('API updateTask not implemented')
}

export async function deleteTask(id: string): Promise<void> {
  // Mock implementation
  throw new Error('API deleteTask not implemented')
}

// Authentication functions - not implemented
export async function login(email: string, password: string): Promise<{ token: string }> {
  throw new Error('Authentication not implemented')
}

export async function logout(): Promise<void> {
  throw new Error('Logout not implemented')
}

export async function getCurrentUser(): Promise<{ name: string; email: string }> {
  // Returns mock user
  return { name: 'Demo User', email: 'demo@example.com' }
}

