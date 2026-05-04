import { useState, useRef } from 'react'
import { getInitials } from '../utils/draw'
import styles from './ResultsScreen.module.css'

const LOGO = `${import.meta.env.BASE_URL}wc2026-logo.svg`

export default function ResultsScreen({ results, teamsData, participants, onCopy, onReset, onRepeat }) {
  const [filter,      setFilter]      = useState('all')
  const [potModal,    setPotModal]    = useState(null)   // pot object | null
  const [repeatModal, setRepeatModal] = useState(false)
  const gridRef = useRef(null)

  function selectFilter(name) {
    setFilter(prev => prev === name ? 'all' : name)
    setTimeout(() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  if (!results.length) return null

  const n       = results.length
  const tpp     = 48 / n
  const date    = new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
  const visible = filter === 'all' ? results : results.filter(r => r.name === filter)

  function handleRepeatConfirm() {
    setRepeatModal(false)
    setFilter('all')
    onRepeat()
  }

  return (
    <div className={styles.screen}>
      <div className="top-bar">
        <div className="top-bar-logo">
          <img src={LOGO} alt="FIFA 2026" />
          Resultados
        </div>
        <button
          className="btn btn-outline"
          style={{ padding: '.4rem 1.1rem', fontSize: '.82rem' }}
          onClick={onReset}
        >
          ← Nuevo Sorteo
        </button>
      </div>

      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.pageTitle}>Resultados del <span>Sorteo</span></h2>
          <div className={styles.metaRow}>
            <span className={styles.chip}>{n} participante{n > 1 ? 's' : ''}</span>
            <span className={styles.chip}>{tpp} equipo{tpp > 1 ? 's' : ''} c/u</span>
            <span className={styles.chip}>{date}</span>
          </div>

          {/* Pot legend — each chip is clickable */}
          <div className={styles.legend}>
            <span className={styles.legendHint}>Ver equipos por bombo:</span>
            {teamsData.pots.map(pot => (
              <button
                key={pot.id}
                className={styles.legendChip}
                onClick={() => setPotModal(pot)}
                title={`Ver equipos del ${pot.name}`}
              >
                <span className={styles.legendDot} style={{ background: pot.color }} />
                {pot.name}
              </button>
            ))}
          </div>
        </div>

        {/* Participant filter */}
        <div className={styles.filterSection}>
          <span className={styles.filterLabel}>Filtrar por participante</span>
          <div className={styles.filterChips}>
            <button
              className={`${styles.filterChip} ${filter === 'all' ? styles.filterActive : ''}`}
              onClick={() => { setFilter('all'); setTimeout(() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50) }}
            >
              Todos
            </button>
            {results.map(r => (
              <button
                key={r.name}
                className={`${styles.filterChip} ${filter === r.name ? styles.filterActive : ''}`}
                onClick={() => selectFilter(r.name)}
              >
                {getInitials(r.name)}
                <span className={styles.filterChipName}>{r.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results grid */}
        <div ref={gridRef} className={`${styles.grid} ${filter !== 'all' ? styles.gridSingle : ''}`}>
          {visible.map((r, i) => (
            <div
              key={r.name}
              className={`card ${styles.card} animate-flip`}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.avatar}>{getInitials(r.name)}</div>
                <div className={styles.name}>{r.name}</div>
              </div>

              <div className={styles.teams}>
                {r.assignments.flatMap(a =>
                  a.teams.map(t => (
                    <div key={t.id} className={`${styles.teamRow} pot-${a.potId}`}>
                      <span className={`fi fi-${t.isoCode} ${styles.flag}`} />
                      <div className={styles.teamInfo}>
                        <div className={styles.teamName}>{t.name}</div>
                        <div className={styles.teamGroup}>{t.group}</div>
                      </div>
                      <span className="pot-tag">B{a.potId}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className="btn btn-gold" onClick={() => setRepeatModal(true)}>
            🔁 Repetir Sorteo
          </button>
          <button className="btn btn-outline" onClick={onCopy}>📋 Copiar</button>
          <button className="btn btn-outline" onClick={onReset}>← Nuevo Sorteo</button>
        </div>
      </div>

      {/* ── Pot modal ────────────────────────────── */}
      {potModal && (
        <div className={styles.overlay} onClick={e => e.target === e.currentTarget && setPotModal(null)}>
          <div className={styles.potModal}>
            <div className={styles.potModalHeader} style={{ borderColor: potModal.color }}>
              <div className={styles.potModalTitle}>
                <span className={styles.potModalDot} style={{ background: potModal.color }} />
                <span>{potModal.name}</span>
                <span className={styles.potModalDesc}>{potModal.description}</span>
              </div>
              <button className={styles.modalClose} onClick={() => setPotModal(null)}>✕</button>
            </div>

            <div className={styles.potGrid}>
              {potModal.teams.map(t => (
                <div key={t.id} className={styles.potTeamCard}>
                  <span className={`fi fi-${t.isoCode} ${styles.potFlag}`} />
                  <div className={styles.potTeamName}>{t.name}</div>
                  <div className={styles.potTeamGroup} style={{ color: potModal.color }}>{t.group}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Repeat confirm modal ─────────────────── */}
      {repeatModal && (
        <div className={styles.overlay} onClick={e => e.target === e.currentTarget && setRepeatModal(false)}>
          <div className={styles.confirmModal}>
            <div className={styles.confirmIcon}>🔁</div>
            <h3 className={styles.confirmTitle}>¿Repetir el sorteo?</h3>
            <p className={styles.confirmDesc}>
              Se realizará un nuevo sorteo aleatorio con los mismos{' '}
              <strong>{participants.length} participantes</strong>. Los resultados actuales se reemplazarán.
            </p>

            <ul className={styles.confirmList}>
              {participants.map((p, i) => (
                <li key={p.name}>
                  <span className={styles.confirmNum}>{i + 1}</span>
                  {p.name}
                </li>
              ))}
            </ul>

            <div className={styles.confirmActions}>
              <button className="btn btn-outline" onClick={() => setRepeatModal(false)}>
                Cancelar
              </button>
              <button className="btn btn-gold" onClick={handleRepeatConfirm}>
                Sí, repetir sorteo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
