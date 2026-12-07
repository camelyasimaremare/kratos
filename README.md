# KRATOS — Heavy Equipment Landing Page

Landing page marketing perusahaan alat berat. **Vue 3 (Composition API) + Vite**, tanpa backend.

## Menjalankan

    npm install
    npm run dev       # development  -> http://localhost:5173
    npm run build     # build produksi
    npm run preview   # cek hasil build

## Struktur project

    src/
      main.js                  entry, daftarkan directive v-reveal
      App.vue                  Navbar + HomePage + Footer
      style.css                design token, komponen global, RESPONSIVE LAYER
      views/
        HomePage.vue           menyusun seluruh section
      components/
        Navbar.vue  HeroSection.vue  AboutSection.vue  EquipmentSection.vue
        ServicesSection.vue  WhyChooseUs.vue  ProjectGallery.vue
        ContactSection.vue  FooterSection.vue          <- section
        EquipmentCard.vue  ServiceCard.vue  FeatureCard.vue
        ProjectCard.vue  StatItem.vue                  <- card reusable
        EquipmentModal.vue  ImageLightbox.vue          <- overlay
        SectionHeading.vue  FormField.vue  SmartImage.vue
        Icon.vue  BrandLogo.vue                        <- elemen dasar reusable
      data/
        site.js  equipment.js  services.js             <- data statis (ubah konten di sini)
      utils/contact.js         link WhatsApp & Gmail
      composables/useCountUp.js
      directives/reveal.js

## Prinsip yang dipakai

**1. Component dipisah berdasarkan fungsi dan dipanggil ulang.**
Contoh: `EquipmentCard.vue` ditulis sekali, dipanggil 5 kali lewat `v-for` di
`EquipmentSection.vue`. Hal yang sama untuk `ServiceCard`, `FeatureCard`, `ProjectCard`,
`FormField`, dan `SectionHeading`. Data dipisah dari tampilan (folder `data/`).

**2. Responsive dikerjakan bersama tiap section, dan terpusat.**
Aturan responsive yang umum ada di satu tempat: bagian 8 `src/style.css`.
Komponen tidak menulis media query layout sendiri, cukup memakai class:

    <div class="grid cols-3">   3 kolom -> 2 (<=1100px) -> 1 (<=640px)
    <div class="grid cols-4">   4 kolom -> 2 -> 1
    <div class="split">         2 kolom -> 1 (<=960px)
    <div class="actions">       grup tombol, penuh di mobile

Jarak section dan gutter memakai token `--section-py` dan `--gutter` yang diubah di satu
breakpoint. Media query yang tersisa di komponen hanya yang spesifik komponen tersebut
(menu hamburger di `Navbar`, tombol scroll di `HeroSection`).

**3. Contact tanpa backend.**
Form divalidasi (nama, pesan; email opsional). Tombol **WhatsApp** membuka `wa.me` dengan
pesan terisi, tombol **Gmail** membuka compose Gmail dengan penerima, subjek, dan isi terisi.
Nomor dan email diambil dari `data/site.js`.

## Gambar
Lihat `public/images/README.md`.
