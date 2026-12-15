# Struktur Jira — KRATOS Landing Page

Hierarki: **Epic -> Task -> Subtask**.
Aturan dari dosen: setiap task punya **deskripsi**, tidak ada task kosong, dan
**responsive bukan task tersendiri** — responsive masuk ke "Definition of Done"
setiap section.

**Definition of Done (tempel di setiap task section):**
- [ ] Tampilan sesuai desain di desktop
- [ ] Responsive di tablet dan mobile (tanpa horizontal scroll)
- [ ] Memakai component reusable dan class responsive global (`style.css` bagian 8)
- [ ] Tidak ada kode / CSS yang diulang

---

## Epic: Homepage (Landing Page)

### Task 1 — Navigation bar
**Deskripsi:** Navbar transparan dengan backdrop blur, logo KRATOS, menu (Home, About, Equipment, Services, Projects, Contact), tombol Get in Touch, scroll-spy, dan hamburger menu di mobile.
| Subtask | Deskripsi |
|---|---|
| Navbar layout | Struktur navbar desktop dan efek blur saat scroll (`Navbar.vue`) |
| Brand logo component | Logo reusable di navbar dan footer (`BrandLogo.vue`) |
| Mobile menu | Hamburger, panel menu, kunci scroll, tutup dengan Esc |

### Task 2 — Hero section
**Deskripsi:** Foto alat berat besar, headline, deskripsi, tombol Explore Equipment dan Contact Us, serta panel keunggulan.
| Subtask | Deskripsi |
|---|---|
| Hero layout | Background foto + overlay, grid teks dan panel (`HeroSection.vue`) |
| SmartImage component | Gambar dengan placeholder otomatis (`SmartImage.vue`) |
| Hero highlights data | Data keunggulan di `data/site.js` |

### Task 3 — About company
**Deskripsi:** Profil perusahaan, foto, dan statistik angka contoh.
| Subtask | Deskripsi |
|---|---|
| Section layout | Kombinasi teks dan gambar (`AboutSection.vue`) |
| Stat component | Kartu statistik dengan animasi hitung (`StatItem.vue`, `useCountUp.js`) |

### Task 4 — Equipment section
**Deskripsi:** Menampilkan Excavator, Bulldozer, Wheel Loader, Dump Truck, dan Crane dengan foto, nama, deskripsi, dan tombol detail.
| Subtask | Deskripsi |
|---|---|
| Section layout | Grid kartu dan kartu CTA (`EquipmentSection.vue`) |
| Card component | Kartu alat reusable (`EquipmentCard.vue`) |
| Detail modal | Popup spesifikasi (`EquipmentModal.vue`) |
| Equipment data | Data statis alat (`data/equipment.js`) |

### Task 5 — Our services
**Deskripsi:** Empat layanan: Rental, Maintenance, Technical Support, Project Consultation.
| Subtask | Deskripsi |
|---|---|
| Section layout | Grid layanan (`ServicesSection.vue`) |
| Card component | Kartu layanan reusable (`ServiceCard.vue`) |
| Services data | Data statis (`data/services.js`) |

### Task 6 — Why choose us
**Deskripsi:** Empat keunggulan perusahaan.
| Subtask | Deskripsi |
|---|---|
| Section layout | Layout dua kolom (`WhyChooseUs.vue`) |
| Card component | Kartu keunggulan reusable (`FeatureCard.vue`) |

### Task 7 — Project gallery
**Deskripsi:** Grid foto proyek dengan hover effect dan tampilan foto penuh.
| Subtask | Deskripsi |
|---|---|
| Section layout | Grid mosaik (`ProjectGallery.vue`) |
| Card component | Tile proyek reusable (`ProjectCard.vue`) |
| Lightbox | Preview foto penuh (`ImageLightbox.vue`) |
| Gallery data | Data proyek dan path foto |

### Task 8 — Contact us
<<<<<<< HEAD
**Deskripsi:** Informasi kontak dan form pesan dengan validasi; pesan dikirim ke email penerima lewat EmailJS.
=======
**Deskripsi:** Informasi kontak dan form pesan dengan validasi; pesan dikirim lewat WhatsApp atau Gmail.
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)
| Subtask | Deskripsi |
|---|---|
| Section layout | Info kontak + form (`ContactSection.vue`) |
| Form field component | Input reusable dengan pesan error (`FormField.vue`) |
| Form validation | Nama dan pesan wajib, email opsional tapi harus valid |
<<<<<<< HEAD
| Email integration (EmailJS) | Pengiriman pesan form ke email penerima lewat EmailJS, kunci disimpan di `.env` |
=======
| WhatsApp / Gmail integration | Pembuat link pesan terisi (`utils/contact.js`) |
>>>>>>> bc496f5 (feat(KKRAT-21): implement navigation bar and mobile menu)

### Task 9 — Footer
**Deskripsi:** Logo, deskripsi, quick links, informasi kontak, copyright.
| Subtask | Deskripsi |
|---|---|
| Footer layout | `FooterSection.vue` |

### Task 10 — Shared foundation
**Deskripsi:** Hal yang dipakai semua section, dikerjakan lebih dulu agar tidak ada kode berulang.
| Subtask | Deskripsi |
|---|---|
| Design tokens | Warna, radius, shadow, font (`style.css`) |
| Global responsive layer | Class `grid`, `cols-*`, `split`, `actions` terpusat (`style.css` bagian 8) |
| SectionHeading component | Heading reusable semua section |
| Icon component | Set icon SVG reusable |
| Reveal animation | Directive `v-reveal` |
