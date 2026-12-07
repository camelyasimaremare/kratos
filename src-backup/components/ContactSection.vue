<script setup>
import { reactive, ref } from 'vue'

const ACCESS_KEY = 'd0123455-1905-4ea9-aca4-936b61a87915'

const contactInfo = [
  {
    label: 'Email',
    value: 'camelya.simaremare@student.president.ac.id',
    icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  },
  {
    label: 'Phone',
    value: '+62 822 9917 2533',
    icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  },
  {
    label: 'Location',
    value: 'Jl. Industri Raya No. 88, Jakarta, Indonesia',
    icon: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  },
  {
    label: 'Working Hours',
    value: 'Mon – Sat, 08.00 – 17.00',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  },
]

const form = reactive({ name: '', email: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const status = ref('idle')
const feedback = ref('')

function validate() {
  errors.name = form.name.trim().length < 2 ? 'Please enter your full name.' : ''
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ? ''
    : 'Please enter a valid email address.'
  errors.message = form.message.trim().length < 10 ? 'Message must be at least 10 characters.' : ''
  return !errors.name && !errors.email && !errors.message
}

async function submit() {
  if (status.value === 'sending') return
  feedback.value = ''
  if (!validate()) return

  status.value = 'sending'
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: 'New message from KRATOS website',
        from_name: 'KRATOS Website',
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      }),
    })
    const data = await res.json()
    if (!data.success) throw new Error(data.message || 'Failed')
    status.value = 'success'
    feedback.value = 'Thank you! Your message has been sent. We will get back to you soon.'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch (e) {
    status.value = 'error'
    feedback.value = 'Message could not be sent. Please check your connection and try again.'
  }
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact__inner">
      <div class="contact__info">
        <span class="eyebrow"><i></i>Contact Us</span>
        <h2>Let’s talk about <span>your project</span></h2>
        <p class="lead">
          Share your requirements and our team will get back to you with the right equipment and a clear proposal.
        </p>
        <ul class="cards">
          <li v-for="item in contactInfo" :key="item.label" class="card">
            <span class="card__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="item.icon"></svg>
            </span>
            <div>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </li>
        </ul>
      </div>

      <form class="form" novalidate @submit.prevent="submit">
        <h3>Send us a message</h3>

        <label class="field">
          <span>Full Name</span>
          <input v-model="form.name" type="text" name="name" placeholder="Your full name" autocomplete="name" />
          <em v-if="errors.name">{{ errors.name }}</em>
        </label>

        <label class="field">
          <span>Email</span>
          <input v-model="form.email" type="email" name="email" placeholder="you@company.com" autocomplete="email" />
          <em v-if="errors.email">{{ errors.email }}</em>
        </label>

        <label class="field">
          <span>Message</span>
          <textarea v-model="form.message" name="message" rows="6" placeholder="Tell us about your project and the equipment you need..."></textarea>
          <em v-if="errors.message">{{ errors.message }}</em>
        </label>

        <button type="submit" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Sending...' : 'Send Message' }}
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>
        </button>

        <p v-if="feedback" class="feedback" :class="status">{{ feedback }}</p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 96px 20px;
  background: linear-gradient(135deg, #e7e7e3 0%, #f5f5f2 100%);
}
.contact__inner {
  max-width: 1160px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #b88a00;
}
.eyebrow i { width: 28px; height: 2px; background: #f5b900; }
h2 {
  font-family: var(--font-display, 'Barlow Condensed', 'Oswald', sans-serif);
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  line-height: 1;
  text-transform: uppercase;
  margin: 14px 0 18px;
  color: #171717;
}
h2 span { color: #b88a00; }
.lead { color: #555; max-width: 460px; line-height: 1.6; margin: 0; }
.cards { list-style: none; padding: 0; margin: 28px 0 0; display: grid; gap: 14px; }
.card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  background: #fafaf8;
  border: 1px solid rgba(23, 23, 23, 0.08);
  border-radius: 18px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}
.card__icon {
  width: 44px; height: 44px; flex: none;
  display: grid; place-items: center;
  border-radius: 12px; background: #171717; color: #f5b900;
}
.card__icon svg { width: 20px; height: 20px; }
.card small {
  display: block; font-size: 0.7rem; letter-spacing: 0.12em;
  text-transform: uppercase; color: #777; margin-bottom: 2px;
}
.card strong { font-weight: 600; color: #171717; font-size: 0.95rem; }

.form {
  display: grid; gap: 18px; padding: 36px;
  background: #171717; color: #fff; border-radius: 28px;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.25);
}
.form h3 {
  margin: 0;
  font-family: var(--font-display, 'Barlow Condensed', 'Oswald', sans-serif);
  font-size: 1.8rem; text-transform: uppercase;
}
.field { display: grid; gap: 8px; }
.field span { font-size: 0.85rem; font-weight: 600; color: #e7e7e3; }
.field input, .field textarea {
  background: #262626; border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px; padding: 14px 16px; color: #fff;
  font: inherit; font-size: 0.95rem; outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.field textarea { resize: vertical; min-height: 140px; }
.field input::placeholder, .field textarea::placeholder { color: #777; }
.field input:focus, .field textarea:focus {
  border-color: #f5b900; box-shadow: 0 0 0 3px rgba(245, 185, 0, 0.2);
}
.field em { font-style: normal; color: #ff8a80; font-size: 0.8rem; }
button {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 16px; border: none; border-radius: 999px;
  background: #f5b900; color: #171717; font: inherit; font-weight: 700;
  cursor: pointer; box-shadow: 0 10px 24px rgba(245, 185, 0, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}
button:hover:not(:disabled) { transform: translateY(-2px); }
button:disabled { opacity: 0.7; cursor: not-allowed; }
.feedback { margin: 0; padding: 12px 14px; border-radius: 12px; font-size: 0.9rem; }
.feedback.success { background: rgba(76, 175, 80, 0.15); color: #a5e3a8; }
.feedback.error { background: rgba(255, 82, 82, 0.15); color: #ffb4ab; }

@media (max-width: 900px) {
  .contact__inner { grid-template-columns: 1fr; gap: 36px; }
  .form { padding: 24px; }
}
</style>