import { useState } from 'react'
import { saveOrder } from './api'

export default function App() {
  return <TeaShop />
}

function TeaShop() {
  const [cups, setCups] = useState(0)
  console.log('TeaShop rendered')

  async function handleAdd() {
    await saveOrder()
    setCups(c => c + 1)
  }

  return (
    <main>
      <h1>Tea shop</h1>
      <p>Cups: {cups}</p>
      <button onClick={handleAdd}>
        Add cup
      </button>
      <button onClick={() => setCups(0)}>Reset</button>
    </main>
  )
}
