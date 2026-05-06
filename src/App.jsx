import { useEffect, useState, useMemo } from 'react'
import './App.css'

function App() {
  const [filter, setFilter] = useState('✅') // ✅ for safe, 🔞 for explicit
  const [data, setData] = useState([])
  const [joke, setJoke] = useState('')

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/randomjokes')
      .then((res) => res.json())
      .then((res) => setData(res.data.data))
      .catch((err) => console.error(err))
  }, [])

  // Filter jokes based on categories
  const { notExplicit, explicit } = useMemo(() => {
    const safe = []
    const all = []
    data.forEach((item) => {
      all.push(item.content)
      if (item.categories.length === 0) {
        safe.push(item.content)
      }
    })
    return { notExplicit: safe, explicit: all }
  }, [data])

  const toggleFilter = () => {
    setFilter((prev) => (prev === '✅' ? '🔞' : '✅'))
  }

  const getRandomIndex = (max) => Math.floor(Math.random() * max)

  const generateJoke = () => {
    const pool = filter === '✅' ? notExplicit : explicit
    if (pool.length > 0) {
      const index = getRandomIndex(pool.length)
      setJoke(pool[index])
    } else {
      setJoke('No jokes found for this category...')
    }
  }

  return (
    <div className="app-container">
      <div className="controls">
        <button className="filter-btn" onClick={toggleFilter}>
          Filter: {filter}
        </button>
        <button className="generate-btn" onClick={generateJoke}>
          Generate Joke
        </button>
      </div>
      
      <div className="joke-display">
        {joke ? <p>{joke}</p> : <p className="placeholder">Click the button to get a laugh!</p>}
      </div>
    </div>
  )
}

export default App

