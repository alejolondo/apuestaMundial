import { useState, useRef } from 'react'
import { getDivisors } from '../utils/draw'
import styles from './ParticipantsScreen.module.css'

const LOGO     = `${import.meta.env.BASE_URL}wc2026-logo.svg`
const DIVISORS = getDivisors(48)

export default function ParticipantsScreen({ participants, onAdd, onRemove, onDraw, onBack }) {
  const [name,  setName]  = useState('')
  const [shake, setShake] = useState(false)
  const nameRef = useRef(null)

  const n      = participants.length
  const isValid = DIVISORS.includes(n) && n > 0
  const tpp    = n > 0 ? 48 / n : null
  const potTpp = n > 0 && 12 % n === 0 ? 12 / n : null

  function handleAdd() {
    const trimmed = name.trim()
    if (!trimmed) {
      setShake(true)
      setTimeout(() => setShake(false), 400)
      nameRef.current?.focus()
      return
    }
    if (participants.some(p => p.name.toLowerCase() === trimmed.toLowerCase())) {
      alert('Ya existe un participante con ese nombre.')
      return
    }
    onAdd({ name: trimmed })
    setName('')
    nameRef.current?.focus()
  }

  function handleKey(e) { if (e.key === 'Enter') handleAdd() }

  function validationInfo() {
    if (n === 0) return null
    if (isValid) {
      const msg = potTpp
        ? `✔ ${n} participantes — ${potTpp} equipo${potTpp > 1 ? 's' : ''} por bombo (${tpp} en total c/u).`
        : `✔ ${n} participantes — ${tpp} equipos en total c/u (distribución plana).`
      return { type: 'ok', msg }
    }
    const next = DIVISORS.find(d => d > n)
    const prev = [...DIVISORS].reverse().find(d => d < n)
    return {
      type: 'warn',
      msg: `✘ ${n} no divide 48 equitativamente. Siguiente válido: ${next ?? '—'}, anterior: ${prev ?? '—'}.`,
    }
  }

  const info = validationInfo()

  return (
    <div className={styles.screen}>
      <div className="top-bar">
        <div className="top-bar-logo">
          <img src={LOGO} alt="FIFA 2026" />
          Sorteo
        </div>
        <button className="btn btn-outline" style={{ padding: '.4rem 1.1rem', fontSize: '.82rem' }} onClick={onBack}>
          ← Inicio
        </button>
      </div>

      <div className={styles.content}>
        <div>
          <h2 className={styles.pageTitle}>
            Agregar <span>Participantes</span>
          </h2>
          <p className={styles.hint}>
            Número permitido (divisores de 48):{' '}
            <strong style={{ color: 'var(--gold)' }}>{DIVISORS.join(', ')}</strong>
          </p>
        </div>

        {/* Form */}
        <div className={`card ${styles.formCard}`}>
          <div className="field">
            <label htmlFor="inp-name">Nombre *</label>
            <input
              id="inp-name"
              ref={nameRef}
              type="text"
              placeholder="Ej: Jairo Barbado"
              maxLength={40}
              autoComplete="off"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={handleKey}
              style={shake ? { animation: 'slideUp .1s ease 0s 3 alternate', borderColor: 'var(--red)' } : {}}
            />
          </div>
          <div className={styles.formActions}>
            <button className="btn btn-gold" onClick={handleAdd}>+ Agregar</button>
          </div>
        </div>

        {/* List header */}
        <div className={styles.listHeader}>
          <h3>Participantes</h3>
          <span className={`${styles.badge} ${n === 0 ? '' : isValid ? styles.badgeOk : styles.badgeError}`}>
            {n} participante{n !== 1 ? 's' : ''}
          </span>
        </div>

        {info && (
          <div className={`${styles.validMsg} ${info.type === 'ok' ? styles.validOk : styles.validWarn}`}>
            {info.msg}
          </div>
        )}

        <div className={styles.list}>
          {participants.length === 0 ? (
            <p className={styles.empty}>Aún no hay participantes. ¡Agrega el primero!</p>
          ) : (
            participants.map((p, i) => (
              <div key={p.name} className={`${styles.item} animate-slide`} style={{ animationDelay: `${i * 0.04}s` }}>
                <span className={styles.num}>{i + 1}</span>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{p.name}</div>
                </div>
                <button className="btn btn-danger" onClick={() => onRemove(i)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <button
            className="btn btn-gold"
            style={{ fontSize: '1.05rem', padding: '.8rem 2.2rem' }}
            onClick={onDraw}
            disabled={!isValid}
          >
            🎲 Realizar Sorteo
          </button>
        </div>
      </div>
    </div>
  )
}
