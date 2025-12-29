import { useState } from 'react'
import './TaskForm.css'

interface TaskFormProps {
  onAdd: (title: string, description?: string) => void
}

function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd(title.trim(), description.trim() || undefined)
      setTitle('')
      setDescription('')
      setShowAdvanced(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-main">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          className="task-form-input"
          required
        />
        <button type="submit" className="task-form-submit">
          Add
        </button>
      </div>
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="task-form-toggle"
      >
        {showAdvanced ? 'Hide' : 'Show'} Advanced Details
      </button>
      {showAdvanced && (
        <div className="task-form-advanced">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task description (optional)"
            className="task-form-description"
          />
          {/* Priority and due date selection UI exists but functionality is not fully connected */}
          <div className="task-form-options">
            <label>
              Priority:
              <select className="task-form-select" disabled>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
            <label>
              Due Date:
              <input type="date" className="task-form-date" disabled />
            </label>
          </div>
        </div>
      )}
    </form>
  )
}

export default TaskForm

