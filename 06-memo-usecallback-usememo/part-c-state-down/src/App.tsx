import {
  Profiler,
  useCallback,
  useMemo,
  useState,
} from 'react'

type Task = {
  id: string
  title: string
}

const FIRST_TASKS: Task[] = [
  { id: 't1', title: 'Pay rent' },
  { id: 't2', title: 'Buy milk' },
  { id: 't3', title: 'Call mom' },
]

// Pretend that this component is slow.
function slowDown(ms: number) {
  const start = performance.now()
  while (performance.now() - start < ms) {
    // do nothing, only wait
  }
}

function logTime(
  id: string,
  phase: string,
  actualDuration: number,
) {
  const ms = Math.round(actualDuration)
  console.log(`${id} ${phase}: ${ms} ms`)
}

export default function App() {
  return <TaskBoard />
}

function TaskBoard() {
  const [tasks, setTasks] = useState(FIRST_TASKS)
  console.log('TaskBoard render')

  function handleAdd(title: string) {
    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), title },
    ])
  }

  const handleDelete = useCallback((id: string) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }, [tasks])

  const sorted = useMemo(
    () =>
      [...tasks].sort((a, b) =>
        a.title.localeCompare(b.title),
      ),
    [tasks],
  )

  return (
    <main>
      <h1>My tasks</h1>
      <NewTask onAdd={handleAdd} />
      <Profiler id="List section" onRender={logTime}>
        <TaskList
          tasks={sorted}
          onDelete={handleDelete}
        />
      </Profiler>
    </main>
  )
}

type NewTaskProps = {
  onAdd: (title: string) => void
}

function NewTask({ onAdd }: NewTaskProps) {
  const [text, setText] = useState('')
  console.log('NewTask render')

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
  console.log('TaskList render')
  slowDown(100)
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
