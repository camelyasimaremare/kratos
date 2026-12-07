<script setup>
import BrandLogo from './BrandLogo.vue'
import { company, navLinks } from '../data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <BrandLogo tone="light" />
        <p>{{ company.description }}</p>
      </div>

      <nav class="footer__col" aria-label="Quick links">
        <h4>Quick Links</h4>
        <ul>
          <li v-for="link in navLinks" :key="link.id">
            <a :href="`#${link.id}`">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="footer__col">
        <h4>Contact Information</h4>
        <ul class="footer__contact">
          <li><span>Email</span><a :href="`mailto:${company.email}`">{{ company.email }}</a></li>
          <li><span>Phone</span><a :href="`tel:${company.phone.replace(/\s/g, '')}`">{{ company.phone }}</a></li>
          <li><span>Address</span>{{ company.address }}</li>
        </ul>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>&copy; {{ year }} {{ company.name }}. All rights reserved.</p>
      <a href="#home" class="footer__top">Back to top &uarr;</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 80px 0 0;
  color: var(--text-on-dark);
  background: #101010;
  border-top: 3px solid var(--yellow);
}
.footer__grid {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 1.2fr;
  gap: 56px;
  padding-bottom: 56px;
}
.footer__brand p {
  max-width: 360px;
  margin-top: 20px;
  font-size: 0.94rem;
}
.footer__col h4 {
  margin-bottom: 20px;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--offwhite);
}
.footer__col ul {
  display: grid;
  gap: 10px;
  font-size: 0.94rem;
}
.footer__col a {
  transition: color 0.25s var(--ease);
}
.footer__col a:hover {
  color: var(--yellow);
}
.footer__contact li {
  display: flex;
  flex-direction: column;
}
.footer__contact span {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--yellow);
}
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 24px;
  padding-bottom: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  font-size: 0.86rem;
}
.footer__top:hover {
  color: var(--yellow);
}

@media (max-width: 860px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
  .footer__brand {
    grid-column: 1 / -1;
  }
}
@media (max-width: 520px) {
  .footer {
    padding-top: 60px;
  }
  .footer__grid {
    grid-template-columns: 1fr;
  }
  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
