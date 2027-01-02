import { useState } from 'react'

type Task = {
  id: string
  title: string
}

const FIRST_TASKS: Task[] = [
  { id: 't1', title: 'Pay rent' },
  { id: 't2', title: 'Buy milk' },
  { id: 't3', title: 'Call mom' },
]

export default function App() {
  return <TaskBoard />
}

function TaskBoard() {
  const [tasks, setTasks] = useState(FIRST_TASKS)

  function handleAdd(title: string) {
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), title },
    ])
  }

  function handleDelete(id: string) {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const sorted = [...tasks].sort((a, b) =>
    a.title.localeCompare(b.title),
  )

  return (
    <main>
      <h1>My tasks</h1>
      <NewTask onAdd={handleAdd} />
      <TaskList
        tasks={sorted}
        onDelete={handleDelete}
      />
    </main>
  )
}

type NewTaskProps = {
  onAdd: (title: string) => void
}

function NewTask({ onAdd }: NewTaskProps) {
  const [text, setText] = useState('')

  function handleClick() {
    onAdd(text)
    setText('')
  }

  return (
    <div className="add">
      <input
        placeholder="New task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClick}>Add</button>
    </div>
  )
}

type TaskListProps = {
  tasks: Task[]
  onDelete: (id: string) => void
}

function TaskList({ tasks, onDelete }: TaskListProps) {
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>
          {t.title}
          <button onClick={() => onDelete(t.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}
