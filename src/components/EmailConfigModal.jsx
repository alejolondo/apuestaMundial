import { useState } from 'react'
import { saveEmailConfig } from '../utils/email'
import styles from './EmailConfigModal.module.css'

export default function EmailConfigModal({ current, onSave, onClose }) {
  const [form, setForm] = useState({
    serviceId:          current?.serviceId          || '',
    templateIndividual: current?.templateIndividual || '',
    templateGlobal:     current?.templateGlobal     || '',
    publicKey:          current?.publicKey          || '',
  })

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function handleSave() {
    if (!form.serviceId || !form.templateIndividual || !form.templateGlobal || !form.publicKey) {
      alert('Completa todos los campos.')
      return
    }
    saveEmailConfig(form)
    onSave(form)
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`card ${styles.modal}`}>
        <div className={styles.header}>
          <h3>⚙ Configurar EmailJS</h3>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <p className={styles.desc}>
          <a href="https://www.emailjs.com" target="_blank" rel="noreferrer">EmailJS</a> permite enviar emails
          directamente desde el navegador sin servidor. Crea una cuenta gratuita (200 emails/mes),
          conecta tu Gmail/Outlook y crea dos plantillas.
        </p>

        <div className={styles.templateInfo}>
          <strong>Variables requeridas en tus plantillas:</strong>
          <div className={styles.twoCol}>
            <div>
              <p className={styles.templateName}>📧 Plantilla Individual</p>
              <code>{'{{to_email}}'}</code> · <code>{'{{to_name}}'}</code><br/>
              <code>{'{{admin_name}}'}</code> · <code>{'{{teams_list}}'}</code><br/>
              <code>{'{{draw_date}}'}</code>
            </div>
            <div>
              <p className={styles.templateName}>📋 Plantilla Global (admin)</p>
              <code>{'{{to_email}}'}</code> · <code>{'{{to_name}}'}</code><br/>
              <code>{'{{all_results}}'}</code><br/>
              <code>{'{{total_participants}}'}</code> · <code>{'{{draw_date}}'}</code>
            </div>
          </div>
        </div>

        <div className={styles.fields}>
          {[
            { key: 'serviceId',          label: 'Service ID',             ph: 'service_xxxxxxx' },
            { key: 'templateIndividual', label: 'Template ID — Individual', ph: 'template_xxxxxxx' },
            { key: 'templateGlobal',     label: 'Template ID — Global/Admin',ph: 'template_xxxxxxx' },
            { key: 'publicKey',          label: 'Public Key',              ph: 'xxxxxxxxxxxxxxxxxxxx' },
          ].map(({ key, label, ph }) => (
            <div className="field" key={key}>
              <label>{label}</label>
              <input
                type="text" placeholder={ph}
                value={form[key]}
                onChange={e => set(key, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <button className="btn btn-outline" onClick={onClose}>Cancelar</button>
          <button className="btn btn-gold" onClick={handleSave}>Guardar configuración</button>
        </div>
      </div>
    </div>
  )
}
