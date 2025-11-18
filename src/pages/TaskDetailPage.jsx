import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import TaskTimer from '../components/TaskTimer'

const formatDate = (value) => {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

const TaskDetailPage = ({ tasks, onToggleStatus }) => {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const { id } = useParams()
  const task = tasks.find((t) => String(t.id) === String(id))

  if (!task) {
    return (
      <main className="app">
        <p>Task not found.</p>
        <Link to="/" className="link-button">
          Back to list
        </Link>
      </main>
    )
  }

  const handleToggle = () => {
    onToggleStatus(task.id)
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>{task.title}</h1>
      </header>
      <section className="app-content">
        <p>
          <strong>Date: </strong>
          {formatDate(task.dateTime)}
        </p>
        <p>
          <strong>Status: </strong>
          {task.status}
        </p>
        {task.tags?.length > 0 && (
          <p>
            <strong>Tags: </strong>
            {task.tags.join(', ')}
          </p>
        )}
        <TaskTimer onRunningChange={setIsSessionActive} />
        <button type="button" onClick={handleToggle} className="primary-button">
          Mark as {task.status === 'done' ? 'pending' : 'done'}
        </button>
      </section>
      <footer className="app-footer">
        <Link to="/" className="link-button" aria-disabled={isSessionActive} onClick={(e) => isSessionActive && e.preventDefault()}>
          {isSessionActive ? 'Session in progress' : 'Back to list'}
        </Link>
      </footer>
    </main>
  )
}

export default TaskDetailPage
