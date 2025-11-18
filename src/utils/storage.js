export const STORAGE_KEY = 'tasks_app_tasks'

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch (error) {
    console.error('Error loading tasks from storage', error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    const raw = JSON.stringify(tasks)
    window.localStorage.setItem(STORAGE_KEY, raw)
  } catch (error) {
    console.error('Error saving tasks to storage', error)
  }
}
