// Membuat link WhatsApp / Gmail dari data form. Tanpa backend.
import { company } from '../data/site'

export function buildMessage({ name, email, message }) {
  const lines = [`Hello KRATOS, my name is ${name.trim()}.`, '', message.trim()]
  if (email && email.trim()) lines.push('', `Reply to: ${email.trim()}`)
  return lines.join('\n')
}

// WhatsApp: pesan sudah terisi, pengguna tinggal menekan Send.
// Tidak perlu email. Nomor memakai format internasional tanpa "+" (company.whatsapp).
export function whatsappUrl(form) {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(buildMessage(form))}`
}

// Gmail (web compose): penerima, subjek, dan isi sudah terisi.
export function gmailUrl(form) {
  const params = [
    ['view', 'cm'],
    ['fs', '1'],
    ['to', company.email],
    ['su', `Inquiry from ${form.name.trim()} - KRATOS website`],
    ['body', buildMessage(form)],
  ]
  const query = params.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
  return `https://mail.google.com/mail/?${query}`
}
