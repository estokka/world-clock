import React, { useMemo, useState, useEffect } from 'react'
import Clock from './Clock.jsx'
import Globe from './Globe.jsx'
import cities from './cities.js'

export default function App() {
  const sorted = useMemo(() => [...cities].sort((a, b) => a.name.localeCompare(b.name)), [])
  const defaultCity = sorted.find(c => c.name.toLowerCase() === 'oslo') || sorted[0]

  const [selected, setSelected] = useState(defaultCity)
  const [spinKey, setSpinKey] = useState(0)
  const [globeSize, setGlobeSize] = useState(560)

  useEffect(() => {
    const size = Math.min(window.innerHeight * 0.9, window.innerWidth * 0.45)
    setGlobeSize(size)
  }, [])

  function onChange(e) {
    const name = e.target.value
    const found = sorted.find(c => c.name === name)
    if (found) setSelected(found)
    // trigger globe spin when a different city is chosen
    setSpinKey(k => k + 1)
  }

  return (
    <div className="app-with-two-cols">
      {/* Left Column: Controls */}
      <div className="left-column">
        <header>
          <h1>World Clock</h1>
          <div className="selected-info">{selected.name} — {selected.timezone}</div>
        </header>

        <section className="controls">
          <label style={{ fontWeight: 600, display: 'block', marginBottom: 8 }}>Choose a city:</label>
          <select aria-label="city-select" value={selected.name} onChange={onChange} style={{ padding: '8px 10px', borderRadius: 6, minWidth: 220 }}>
            {sorted.map(c => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>

          <div className="clocks" style={{ marginTop: 14 }}>
            {selected ? <Clock zone={selected.timezone} label={selected.name} /> : <div>No city selected</div>}
          </div>
        </section>
      </div>

      {/* Right Column: Globe */}
      <div className="right-column">
        <Globe city={selected} size={globeSize} spinKey={spinKey} />
      </div>
    </div>
  )
}
