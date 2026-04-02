import { useState, useEffect } from 'react'
import axios from 'axios'
import About from './components/About'
import './App.css'

function App() {
  const [aboutData, setAboutData] = useState({})
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState({ name: '', description: '' })
  const [health, setHealth] = useState('')

  const BE_URL = 'http://localhost:5000'

  useEffect(() => {
    // Fetch About
    axios.get(`${BE_URL}/about`)
      .then(res => setAboutData(res.data))
      .catch(err => console.error(err))

    // Fetch Health
    axios.get(`${BE_URL}/health`)
      .then(res => setHealth(res.data.status))
      .catch(err => console.error(err))

    // Fetch Items
    fetchItems()
  }, [])

  const fetchItems = () => {
    axios.get(`${BE_URL}/api/items`)
      .then(res => setItems(res.data))
      .catch(err => console.error(err))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post(`${BE_URL}/api/items`, newItem)
      .then(() => {
        fetchItems()
        setNewItem({ name: '', description: '' })
      })
      .catch(err => console.error(err))
  }

  return (
    <div className="App">
      <h1>DEVOPS MINI PROJECT</h1>
      <div className="status">
        Backend Status: <span style={{ color: health === 'ok' ? 'green' : 'red' }}>{health || 'loading...'}</span>
      </div>

      <About data={aboutData} />

      <div className="item-section">
        <h2>Danh sách Items (Database)</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Tên Item" 
            value={newItem.name} 
            onChange={(e) => setNewItem({...newItem, name: e.target.value})}
            required
          />
          <input 
            type="text" 
            placeholder="Mô tả" 
            value={newItem.description} 
            onChange={(e) => setNewItem({...newItem, description: e.target.value})}
          />
          <button type="submit">Thêm mới</button>
        </form>

        <ul>
          {items.map(item => (
            <li key={item._id}>
              <strong>{item.name}</strong>: {item.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
