import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import TasksPage from './pages/TasksPage'
import TaskDetailPage from './pages/TaskDetailPage'
import { loadTasks, saveTasks } from './utils/storage'

const App = () => {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const stored = loadTasks()
    if (stored.length) {
      setTasks(stored)
    } else {
      setTasks([
        {
          id: '1',
          title: 'Review project proposal',
          dateTime: '2025-11-18',
          status: 'pending',
          tags: ['work'],
        },
        {
          id: '2',
          title: 'Team meeting at 3 PM',
          dateTime: '2025-11-18',
          status: 'pending',
          tags: ['meeting'],
        },
        {
          id: '3',
          title: 'Update documentation',
          dateTime: '2025-11-19',
          status: 'done',
          tags: ['docs'],
        },
      ])
    }
  }, [])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const handleAddTask = (task) => {
    setTasks((prev) => [...prev, task])
  }

  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: task.status === 'done' ? 'pending' : 'done' }
          : task,
      ),
    )
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <TasksPage
              tasks={tasks}
              onAddTask={handleAddTask}
              onToggleStatus={handleToggleStatus}
            />
          }
        />
        <Route
          path="/tasks/:id"
          element={<TaskDetailPage tasks={tasks} onToggleStatus={handleToggleStatus} />}
        />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} closeOnClick theme="dark" />
    </>
  )
}

export default App