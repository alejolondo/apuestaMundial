import { useState, useEffect, useCallback } from 'react'
import HomeScreen         from './components/HomeScreen'
import ParticipantsScreen from './components/ParticipantsScreen'
import DrawingScreen      from './components/DrawingScreen'
import ResultsScreen      from './components/ResultsScreen'
import { performDraw, buildCopyText } from './utils/draw'
import { fallbackTeams }              from './data/fallbackTeams'

export default function App() {
  const [screen,       setScreen]       = useState('home')
  const [participants, setParticipants] = useState([])
  const [drawResults,  setDrawResults]  = useState([])
  const [teams,        setTeams]        = useState(null)
  const [toast,        setToast]        = useState(false)

  useEffect(() => {
    fetch('teams.json')
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then(data => setTeams(data))
      .catch(() => setTeams(fallbackTeams))
  }, [])

  const addParticipant = useCallback(p => {
    setParticipants(prev => [...prev, p])
  }, [])

  const removeParticipant = useCallback(i => {
    setParticipants(prev => prev.filter((_, idx) => idx !== i))
  }, [])

  function runDraw() {
    setScreen('drawing')
    setTimeout(() => {
      const results = performDraw(participants, teams)
      setDrawResults(results)
      setScreen('results')
    }, 2200)
  }

  const startDraw  = useCallback(runDraw, [participants, teams])
  const repeatDraw = useCallback(runDraw, [participants, teams])

  const resetApp = useCallback(() => {
    setParticipants([])
    setDrawResults([])
    setScreen('home')
  }, [])

  const copyResults = useCallback(() => {
    navigator.clipboard.writeText(buildCopyText(drawResults)).then(() => {
      setToast(true)
      setTimeout(() => setToast(false), 2500)
    })
  }, [drawResults])

  return (
    <>
      {screen === 'home' && (
        <HomeScreen onStart={() => setScreen('participants')} />
      )}

      {screen === 'participants' && (
        <ParticipantsScreen
          participants={participants}
          onAdd={addParticipant}
          onRemove={removeParticipant}
          onDraw={startDraw}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'drawing' && <DrawingScreen />}

      {screen === 'results' && (
        <ResultsScreen
          results={drawResults}
          teamsData={teams}
          participants={participants}
          onCopy={copyResults}
          onReset={resetApp}
          onRepeat={repeatDraw}
        />
      )}

      <div className={`toast${toast ? ' show' : ''}`}>
        ✅ ¡Copiado al portapapeles!
      </div>
    </>
  )
}
