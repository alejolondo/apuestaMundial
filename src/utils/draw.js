export function getDivisors(n) {
  const d = []
  for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i)
  return d
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function performDraw(participants, teamsData) {
  const n    = participants.length
  const pots = teamsData.pots

  if (12 % n === 0) {
    // Pot-balanced: each person gets (12/n) teams per pot
    const tpp          = 12 / n
    const shuffledPots = pots.map(pot => ({ ...pot, teams: shuffle(pot.teams) }))

    return participants.map((p, i) => ({
      ...p,
      assignments: pots.map((pot, pi) => ({
        potId:    pot.id,
        potName:  pot.name,
        potColor: pot.color,
        teams:    shuffledPots[pi].teams.slice(i * tpp, (i + 1) * tpp),
      })),
    }))
  }

  // Flat distribution for N that doesn't divide pot size (8, 16, 24, 48…)
  const allTeams = shuffle(
    pots.flatMap(pot => pot.teams.map(t => ({ ...t, potId: pot.id, potName: pot.name, potColor: pot.color })))
  )
  const tpp = 48 / n

  return participants.map((p, i) => {
    const slice = allTeams.slice(i * tpp, (i + 1) * tpp)
    const byPot = {}
    pots.forEach(pot => { byPot[pot.id] = { potId: pot.id, potName: pot.name, potColor: pot.color, teams: [] } })
    slice.forEach(t => byPot[t.potId].teams.push(t))

    return {
      ...p,
      assignments: Object.values(byPot).filter(a => a.teams.length > 0),
    }
  })
}

export function getInitials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export function buildCopyText(results) {
  const lines = ['⚽ SORTEO FIFA WORLD CUP 2026 ⚽', '─'.repeat(36), '']
  results.forEach((r, i) => {
    lines.push(`${i + 1}. ${r.name}`)
    r.assignments.forEach(a => {
      a.teams.forEach(t => lines.push(`   ${t.flag} ${t.name} (${a.potName})`))
    })
    lines.push('')
  })
  lines.push(`Generado el ${new Date().toLocaleString('es-CO')}`)
  return lines.join('\n')
}
