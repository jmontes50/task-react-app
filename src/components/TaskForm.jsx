import { useRef, useState } from 'react'
import { toast } from 'react-toastify'

const TaskForm = ({ onAddTask }) => {
  const dialogRef = useRef(null)
  const [title, setTitle] = useState('')
  const [dateTime, setDateTime] = useState('')
  const [tagsInput, setTagsInput] = useState('')

  const openDialog = () => {
    dialogRef.current?.showModal()
  }

  const closeDialog = () => {
    dialogRef.current?.close()
  }

  const resetForm = () => {
    setTitle('')
    setDateTime('')
    setTagsInput('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim()) {
      toast.error('Title is required')
      return
    }

    if (!dateTime) {
      toast.error('Date and time are required')
      return
    }

    const tags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      dateTime,
      status: 'pending',
      tags,
    }

    onAddTask(newTask)
    toast.success('Task added')
    resetForm()
    closeDialog()
  }

  return (
    <>
      <button type="button" className="primary-button floating-button" onClick={openDialog}>
        + Add task
      </button>
      <dialog ref={dialogRef} className="task-dialog">
        <form onSubmit={handleSubmit} className="task-form">
          <h2>Add task</h2>
          <label className="form-field">
            <span>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
            />
          </label>
          <label className="form-field">
            <span>Date &amp; time</span>
            <input
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
            />
          </label>
          <label className="form-field">
            <span>Tags (comma separated)</span>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="work, personal"
            />
          </label>
          <div className="form-actions">
            <button type="button" onClick={closeDialog} className="secondary-button">
              Cancel
            </button>
            <button type="submit" className="primary-button">
              Save
            </button>
          </div>
        </form>
      </dialog>
    </>
  )
}

export default TaskForm
