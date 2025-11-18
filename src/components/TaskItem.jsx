const formatDate = (value) => {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value
  return `${day}/${month}/${year}`
}

const TaskItem = ({ task }) => {
  const isDone = task.status === 'done'

  return (
    <article className={`task-item ${isDone ? 'task-item--done' : ''}`}>
      <div className="task-item-main">
        <h3 className="task-item-title">{task.title}</h3>
        <p className="task-item-date">{formatDate(task.dateTime)}</p>
      </div>
      <div className="task-item-status-dot" aria-label={task.status} />
    </article>
  )
}

export default TaskItem
