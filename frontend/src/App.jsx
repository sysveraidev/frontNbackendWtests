import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [location, setLocation] = useState('Fetching location…')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [greeting, setGreeting] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation('Geolocation is not supported by this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const formatted = `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`
        setLocation(formatted)
      },
      () => setLocation('Unable to retrieve your location.')
    )
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setGreeting('')

    if (!name.trim()) {
      setError('Name is required.')
      return
    }

    if (age === '') {
      setError('Age is required.')
      return
    }

    const numericAge = Number(age)
    if (Number.isNaN(numericAge) || numericAge < 0) {
      setError('Age must be a valid non-negative number.')
      return
    }

    try {
      const response = await fetch('/api/greet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: name.trim(), age: numericAge }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Unexpected error.')
      }

      const data = await response.json()
      setGreeting(data.message)
    } catch (err) {
      setError(err.message || 'Failed to fetch greeting.')
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Welcome!</h1>
        <p className="time">Current time: {currentTime.toLocaleTimeString()}</p>
        <p className="location">Your location: {location}</p>
      </header>

      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />

        <label htmlFor="age">Age</label>
        <input
          id="age"
          name="age"
          type="number"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          placeholder="Enter your age"
          min="0"
        />

        <button type="submit">Get greeting</button>
      </form>

      {greeting && <p className="greeting" role="status">{greeting}</p>}
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}

export default App
