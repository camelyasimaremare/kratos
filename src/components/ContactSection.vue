<script setup>
import { reactive, ref } from 'vue'
import emailjs from '@emailjs/browser'
import SectionHeading from './SectionHeading.vue'
import FormField from './FormField.vue'
import Icon from './Icon.vue'
import { company } from '../data/site'

// Kartu informasi kontak (data diambil dari data/site.js)
const info = [
  { icon: 'mail', label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: 'phone', label: 'Phone / WhatsApp', value: company.phone, href: `tel:${company.whatsapp}` },
  { icon: 'map-pin', label: 'Location', value: company.address },
  { icon: 'clock', label: 'Working Hours', value: company.hours },
]

const form = reactive({ name: '', email: '', phone: '', message: '' })
const errors = reactive({ name: '', email: '', phone: '', message: '' })
const notice = ref('')
const status = ref('') // 'success' | 'error'
const sending = ref(false)

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^[0-9+\s-]{8,16}$/

function validateField(field) {
  if (field === 'name') {
    errors.name = form.name.trim().length < 2 ? 'Please enter your name.' : ''
  } else if (field === 'email') {
    // email opsional, tapi jika diisi harus valid
    errors.email = form.email.trim() && !emailRe.test(form.email.trim())
      ? 'Please enter a valid email address.'
      : ''
  } else if (field === 'phone') {
    // nomor telepon opsional, tapi jika diisi harus valid
    errors.phone = form.phone.trim() && !phoneRe.test(form.phone.trim())
      ? 'Please enter a valid phone number.'
      : ''
  } else if (field === 'message') {
    errors.message = form.message.trim().length < 10 ? 'Message should be at least 10 characters.' : ''
  }
  return !errors[field]
}
const validateAll = () => ['name', 'email', 'phone', 'message'].map(validateField).every(Boolean)

// Pesan dikirim langsung ke email lewat EmailJS (pengunjung tidak perlu membuka email).
async function send() {
  notice.value = ''
  status.value = ''
  if (!validateAll()) return

<<<<<<< HEAD
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

  if (!serviceId || !templateId || !publicKey) {
    console.error('Env EmailJS belum terbaca:', { serviceId, templateId, publicKey })
    status.value = 'error'
    notice.value = 'Konfigurasi EmailJS (.env) belum terbaca. Pastikan file .env ada di folder root lalu restart npm run dev.'
    return
  }

  sending.value = true
  try {
    await emailjs.send(
      serviceId,
      templateId,
=======
  sending.value = true
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
      {
        name: form.name.trim(),
        email: form.email.trim() || 'Tidak diisi',
        phone: form.phone.trim() || 'Tidak diisi',
        message: form.message.trim(),
      },
<<<<<<< HEAD
      { publicKey },
=======
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
    )
    status.value = 'success'
    notice.value = 'Thank you! Your message has been sent. We will get back to you soon.'
    form.name = ''
    form.email = ''
    form.phone = ''
    form.message = ''
  } catch (err) {
<<<<<<< HEAD
    console.error('Detail error EmailJS:', err?.status, err?.text || err)
    status.value = 'error'
    notice.value = err?.text
      ? `Gagal mengirim: ${err.text}`
      : 'Sorry, something went wrong. Please try again in a moment.'
=======
    console.error(err)
    status.value = 'error'
    notice.value = 'Sorry, something went wrong. Please try again in a moment.'
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section id="contact" class="section section--soft section--glow">
    <div class="container split contact__grid">
      <div>
        <SectionHeading
          eyebrow="Contact Us"
          lead="Share your requirements and our team will get back to you with the right equipment and a clear proposal."
          flush
        >
          Let's Talk About <em>Your Project</em>
        </SectionHeading>

        <ul class="contact__list" v-reveal="100">
          <li v-for="item in info" :key="item.label" class="contact__item glass-light">
            <span class="contact__icon"><Icon :name="item.icon" :size="20" /></span>
            <span class="contact__meta">
              <small>{{ item.label }}</small>
              <a v-if="item.href" :href="item.href">{{ item.value }}</a>
              <span v-else>{{ item.value }}</span>
            </span>
          </li>
        </ul>
      </div>

      <form class="contact__form" novalidate @submit.prevent="send" v-reveal="120">
        <h3 class="form__title">Send Us a Message</h3>

        <FormField
          id="c-name"
          v-model="form.name"
          label="Full Name"
          placeholder="Your full name"
          autocomplete="name"
          :error="errors.name"
          @blur="validateField('name')"
        />
        <FormField
          id="c-email"
          v-model="form.email"
          label="Email"
          type="email"
          placeholder="you@company.com"
          autocomplete="email"
          optional
          :error="errors.email"
          @blur="validateField('email')"
        />
        <FormField
          id="c-phone"
          v-model="form.phone"
          label="Phone Number"
          type="tel"
          placeholder="+62 ..."
          autocomplete="tel"
          optional
          :error="errors.phone"
          @blur="validateField('phone')"
        />
        <FormField
          id="c-message"
          v-model="form.message"
          label="Message"
          placeholder="Tell us about your project and the equipment you need..."
          multiline
          :error="errors.message"
          @blur="validateField('message')"
        />

        <div class="actions form__actions">
          <button type="submit" class="btn btn--primary" :disabled="sending">
            {{ sending ? 'Sending...' : 'Send Message' }} <Icon name="send" :size="17" />
          </button>
        </div>

        <p
          v-if="notice"
          class="form__notice"
          :class="{ 'form__notice--error': status === 'error' }"
          role="status"
        >
          <Icon v-if="status === 'success'" name="check" :size="18" /> {{ notice }}
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact__grid {
  --split: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: start;
}
.contact__list {
  display: grid;
  gap: 14px;
  margin-top: 36px;
}
.contact__item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: var(--radius);
  transition:
    transform 0.3s var(--ease),
    box-shadow 0.3s var(--ease);
}
.contact__item:hover {
  transform: translateX(6px);
  box-shadow: var(--shadow);
}
.contact__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--charcoal);
  color: var(--yellow);
}
.contact__meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.contact__meta small {
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gray);
}
.contact__meta a,
.contact__meta span {
  font-weight: 500;
  overflow-wrap: anywhere;
}
.contact__meta a:hover {
  color: var(--yellow-dark);
}

.contact__form {
  padding: clamp(26px, 4vw, 40px) clamp(20px, 4vw, 36px);
  border-radius: var(--radius-lg);
  background: var(--charcoal);
  color: var(--offwhite);
  box-shadow: var(--shadow);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.form__title {
  margin-bottom: 26px;
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  text-transform: uppercase;
  line-height: 1;
}
.form__actions {
  margin-top: 4px;
}
.form__actions .btn {
  flex: 1 1 220px;
}
.form__actions .btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.form__notice {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  color: #d8f5c8;
  background: rgba(120, 200, 90, 0.14);
  border: 1px solid rgba(120, 200, 90, 0.35);
}
.form__notice--error {
  color: #ffd2cc;
  background: rgba(220, 70, 50, 0.14);
  border-color: rgba(220, 70, 50, 0.4);
}
.form__notice svg {
  flex: none;
  margin-top: 2px;
}
</style>
