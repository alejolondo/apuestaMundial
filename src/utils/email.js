import emailjs from '@emailjs/browser'

const CONFIG_KEY = 'fifa2026_emailjs_config'

export function saveEmailConfig(cfg) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg))
}

export function loadEmailConfig() {
  try {
    return JSON.parse(localStorage.getItem(CONFIG_KEY)) || null
  } catch {
    return null
  }
}

export function isEmailConfigured(cfg) {
  return cfg && cfg.serviceId && cfg.templateIndividual && cfg.templateGlobal && cfg.publicKey
}

function teamsText(assignments) {
  return assignments
    .flatMap(a => a.teams.map(t => `  • ${t.name} (${a.potName} · ${t.group})`))
    .join('\n')
}

function allResultsText(results) {
  return results
    .map((r, i) => {
      const teams = teamsText(r.assignments)
      return `${i + 1}. ${r.name}${r.email ? ' <' + r.email + '>' : ''}\n${teams}`
    })
    .join('\n\n')
}

export async function sendAllEmails(cfg, adminInfo, results) {
  const date = new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })
  const opts  = { publicKey: cfg.publicKey }
  const sent  = []
  const failed = []

  // Global email to admin
  try {
    await emailjs.send(cfg.serviceId, cfg.templateGlobal, {
      to_email:   adminInfo.email,
      to_name:    adminInfo.name,
      admin_name: adminInfo.name,
      all_results: allResultsText(results),
      total_participants: results.length,
      draw_date:  date,
    }, opts)
    sent.push(adminInfo.email)
  } catch (e) {
    failed.push({ email: adminInfo.email, error: e?.text || 'Error desconocido' })
  }

  // Individual emails
  for (const r of results) {
    if (!r.email) continue
    try {
      await emailjs.send(cfg.serviceId, cfg.templateIndividual, {
        to_email:   r.email,
        to_name:    r.name,
        admin_name: adminInfo.name,
        admin_email: adminInfo.email,
        teams_list: teamsText(r.assignments),
        draw_date:  date,
      }, opts)
      sent.push(r.email)
    } catch (e) {
      failed.push({ email: r.email, error: e?.text || 'Error desconocido' })
    }
  }

  return { sent, failed }
}
