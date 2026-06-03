import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())

  // Mood logs state
  const [moodLogs, setMoodLogs] = useState([
    { id: 1, mood: 'Focused', emoji: '🎯', color: '#8b5cf6', date: 'Yesterday' },
    { id: 2, mood: 'Happy', emoji: '☀️', color: '#eab308', date: '2 days ago' },
    { id: 3, mood: 'Chill', emoji: '🍃', color: '#10b981', date: '3 days ago' }
  ])

  // Habits state
  const [habits, setHabits] = useState([
    { id: 1, name: 'Read 15 Pages', streak: 4, completedToday: true },
    { id: 2, name: 'Meditate', streak: 0, completedToday: false },
    { id: 3, name: 'Code React Projects', streak: 8, completedToday: true }
  ])
  const [newHabitName, setNewHabitName] = useState('')

  // Active clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Mood options list
  const moodOptions = [
    { name: 'Happy', emoji: '☀️', color: '#eab308' },
    { name: 'Chill', emoji: '🍃', color: '#10b981' },
    { name: 'Focused', emoji: '🎯', color: '#8b5cf6' },
    { name: 'Tired', emoji: '💤', color: '#6366f1' },
    { name: 'Sad', emoji: '🌧️', color: '#3b82f6' }
  ]

  const handleLogMood = (option) => {
    const newLog = {
      id: Date.now(),
      mood: option.name,
      emoji: option.emoji,
      color: option.color,
      date: 'Today'
    }
    // Remove previous 'Today' logs for simplicity
    const cleanedLogs = moodLogs.filter(log => log.date !== 'Today')
    setMoodLogs([newLog, ...cleanedLogs])
  }

  // Habit Actions
  const handleToggleHabit = (id) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const nextCompleted = !habit.completedToday
        return {
          ...habit,
          completedToday: nextCompleted,
          streak: nextCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1)
        }
      }
      return habit
    }))
  }

  const handleAddHabit = (e) => {
    e.preventDefault()
    if (!newHabitName.trim()) return
    const newHabit = {
      id: Date.now(),
      name: newHabitName.trim(),
      streak: 0,
      completedToday: false
    }
    setHabits([...habits, newHabit])
    setNewHabitName('')
  }

  const handleDeleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id))
  }

  const getGreeting = () => {
    const hour = time.getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  // Calculate mood stats percentages
  const getMoodStats = () => {
    const counts = {}
    moodLogs.forEach(log => {
      counts[log.mood] = (counts[log.mood] || 0) + 1
    })
    return moodOptions.map(opt => ({
      ...opt,
      percentage: Math.round(((counts[opt.name] || 0) / moodLogs.length) * 100)
    }))
  }

  return (
    <div className="mood-container">
      {/* Header */}
      <header className="mood-header">
        <div className="brand">
          <div className="brand-logo">M</div>
          <div>
            <h1>MoodFlow</h1>
            <p className="subtitle">Visual Mood & Habit Sync</p>
          </div>
        </div>
        <div className="clock-widget">
          <div className="clock-time">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
          <div className="clock-date">
            {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </header>

      {/* Main Grid split */}
      <main className="mood-grid">
        
        {/* Left Side: Mood Logger & Stats */}
        <div className="left-panel">
          
          {/* Mood Selector card */}
          <section className="glass-card mood-selector-card">
            <span className="badge">Daily Logger</span>
            <h2>{getGreeting()}, Emily.</h2>
            <p className="welcome-desc">How is your mental focus flow today? Select your primary mood emoji below.</p>

            <div className="mood-emoji-row">
              {moodOptions.map(opt => (
                <button 
                  key={opt.name}
                  className="mood-emoji-btn"
                  onClick={() => handleLogMood(opt)}
                  style={{ '--mood-color': opt.color }}
                >
                  <span className="emoji-display">{opt.emoji}</span>
                  <span className="mood-name-label">{opt.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Mood statistics breakdown */}
          <section className="glass-card mood-stats-card">
            <h3>Recent Mood Trends</h3>
            <p className="stats-desc">Aggregated distribution based on recent daily logs.</p>
            
            <div className="stats-bars-list">
              {getMoodStats().map(stat => (
                <div key={stat.name} className="stat-row">
                  <div className="stat-meta">
                    <span>{stat.emoji} {stat.name}</span>
                    <strong>{stat.percentage}%</strong>
                  </div>
                  <div className="bar-track">
                    <div 
                      className="bar-fill" 
                      style={{ width: `${stat.percentage}%`, backgroundColor: stat.color }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Side: Habit Streaks */}
        <div className="right-panel">
          <section className="glass-card habits-card">
            <div className="card-header">
              <h3>Habit Sync Tracker</h3>
              <span className="count-badge">{habits.filter(h => h.completedToday).length} completed</span>
            </div>

            <form onSubmit={handleAddHabit} className="habit-form">
              <input 
                type="text" 
                placeholder="Track new habit (e.g. Read)..." 
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                className="habit-input"
              />
              <button type="submit" className="add-habit-btn">+</button>
            </form>

            <div className="habits-list">
              {habits.map(h => (
                <div key={h.id} className={`habit-row ${h.completedToday ? 'completed' : ''}`}>
                  <div className="habit-left" onClick={() => handleToggleHabit(h.id)}>
                    <div className="checkbox">
                      {h.completedToday && <div className="checked-indicator" />}
                    </div>
                    <div>
                      <span className="habit-name-text">{h.name}</span>
                      <span className="streak-indicator">🔥 {h.streak} day streak</span>
                    </div>
                  </div>
                  <button className="del-btn" onClick={() => handleDeleteHabit(h.id)}>&times;</button>
                </div>
              ))}
            </div>
          </section>
        </div>

      </main>
    </div>
  )
}

export default App
