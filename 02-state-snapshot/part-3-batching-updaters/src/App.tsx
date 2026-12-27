import { useState } from 'react'

export default function App() {
  return <TeaShop />
}

function TeaShop() {
  const [cups, setCups] = useState(0)
  console.log('TeaShop rendered')

  function handleAdd() {
    setCups(cups + 1)
  }

  function handleAddThree() {
    setCups(c => c + 1)
    setCups(c => c + 1)
    setCups(c => c + 1)
  }

  return (
    <main>
      <h1>Tea shop</h1>
      <p>Cups: {cups}</p>
      <button onClick={handleAdd}>
        Add cup
      </button>
      <button onClick={handleAddThree}>Add three</button>
      <button onClick={() => setCups(0)}>Reset</button>
    </main>
  )
}
