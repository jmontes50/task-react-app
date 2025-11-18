import { Link } from 'react-router-dom'
import TaskItem from './TaskItem'

const TaskList = ({ tasks }) => {
  if (!tasks.length) {
    return <p className="empty-text">No tasks yet. Add your first task!</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <Link to={`/tasks/${task.id}`} className="task-link">
            <TaskItem task={task} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
