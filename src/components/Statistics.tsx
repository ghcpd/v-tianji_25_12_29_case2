// Statistics component - UI exists but data calculation is incomplete
// This component is not currently rendered in the app

import { Task } from '../types'
import './Statistics.css'

interface StatisticsProps {
  tasks: Task[]
}

function Statistics({ tasks }: StatisticsProps) {
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const active = total - completed

  // Priority breakdown calculation exists but may not be accurate
  const priorityCounts = {
    high: tasks.filter(t => t.priority === 'high').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    low: tasks.filter(t => t.priority === 'low').length,
  }

  // Completion rate calculation - needs verification
  const completionRate = total > 0 ? (completed / total) * 100 : 0

  return (
    <div className="statistics">
      <h3>Statistics</h3>
      <div className="statistics-grid">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{active}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completionRate.toFixed(0)}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>
      <div className="statistics-priority">
        <h4>Priority Distribution</h4>
        <div className="priority-bars">
          <div className="priority-bar">
            <span>High</span>
            <div className="bar">
              <div 
                className="bar-fill high" 
                style={{ width: `${(priorityCounts.high / total) * 100}%` }}
              />
            </div>
            <span>{priorityCounts.high}</span>
          </div>
          <div className="priority-bar">
            <span>Medium</span>
            <div className="bar">
              <div 
                className="bar-fill medium" 
                style={{ width: `${(priorityCounts.medium / total) * 100}%` }}
              />
            </div>
            <span>{priorityCounts.medium}</span>
          </div>
          <div className="priority-bar">
            <span>Low</span>
            <div className="bar">
              <div 
                className="bar-fill low" 
                style={{ width: `${(priorityCounts.low / total) * 100}%` }}
              />
            </div>
            <span>{priorityCounts.low}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistics

