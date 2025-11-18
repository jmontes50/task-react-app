import TaskList from '../components/TaskList'
import TaskForm from '../components/TaskForm'

const TasksPage = ({ tasks, onAddTask, onToggleStatus }) => {
  return (
    <main className="app">
      <header className="app-header">
        <h1>My Tasks</h1>
        <p className="app-subtitle">Simple task manager</p>
      </header>

      <section className="app-content">
        <TaskList tasks={tasks} />
      </section>

      <TaskForm onAddTask={onAddTask} />
    </main>
  )
}

export default TasksPage
