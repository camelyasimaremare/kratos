# KRATOS — Heavy Equipment Landing Page

<<<<<<< HEAD
Landing page marketing perusahaan alat berat. **Vue 3 (Composition API) + Vite**, tanpa backend sendiri.
=======
Landing page marketing perusahaan alat berat. **Vue 3 (Composition API) + Vite**, tanpa backend.
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)

## Menjalankan

    npm install
    npm run dev       # development  -> http://localhost:5173
    npm run build     # build produksi
    npm run preview   # cek hasil build

<<<<<<< HEAD
## Konfigurasi form kontak (EmailJS)

Buat file `.env` di folder utama (sejajar dengan `package.json`):

    VITE_EMAILJS_SERVICE_ID=isi_service_id
    VITE_EMAILJS_TEMPLATE_ID=isi_template_id
    VITE_EMAILJS_PUBLIC_KEY=isi_public_key

Nilainya diambil dari dashboard emailjs.com. File `.env` sudah masuk `.gitignore`
sehingga tidak ikut ke Git. Setelah mengubah `.env`, jalankan ulang `npm run dev`.

=======
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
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
<<<<<<< HEAD
=======
      utils/contact.js         link WhatsApp & Gmail
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
      composables/useCountUp.js
      directives/reveal.js

## Prinsip yang dipakai

**1. Component dipisah berdasarkan fungsi dan dipanggil ulang.**
Contoh: `EquipmentCard.vue` ditulis sekali, dipanggil 5 kali lewat `v-for` di
`EquipmentSection.vue`. Hal yang sama untuk `ServiceCard`, `FeatureCard`, `ProjectCard`,
<<<<<<< HEAD
dan `SectionHeading`. Data dipisah dari tampilan (folder `data/`).
=======
`FormField`, dan `SectionHeading`. Data dipisah dari tampilan (folder `data/`).
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)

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

<<<<<<< HEAD
**3. Contact tanpa backend sendiri.**
Form divalidasi di sisi browser (nama, email, pesan). Setelah valid, pesan dikirim lewat
layanan EmailJS langsung dari browser ke email penerima, jadi tidak perlu membuat server
sendiri. Service ID, Template ID, dan Public Key dibaca dari file `.env`.

## Gambar
Lihat `public/images/README.md`.
=======
**3. Contact tanpa backend.**
Form divalidasi (nama, pesan; email opsional). Tombol **WhatsApp** membuka `wa.me` dengan
pesan terisi, tombol **Gmail** membuka compose Gmail dengan penerima, subjek, dan isi terisi.
Nomor dan email diambil dari `data/site.js`.

## Gambar
Lihat `public/images/README.md`.
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
