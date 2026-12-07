# Folder gambar KRATOS

Foto diakses lewat path `/images/...`. Jika file belum ada, website menampilkan placeholder
(bukan broken image); saat `npm run dev` placeholder menampilkan nama file yang dibutuhkan.

| File / path                                              | Dipakai di          |
| -------------------------------------------------------- | ------------------- |
| hero-excavator.jpg                                       | Hero                |
| about-company.jpg                                        | About Company       |
| excavator.jpg, bulldozer.jpg, wheel-loader.jpg           | Kartu Equipment     |
| dump-truck.jpg                                           | Kartu Equipment     |
| projects/highway-expansion/img-5.jpg                     | Kartu Crane         |
| projects/highway-expansion/img-3.jpg                     | Galeri: Highway     |
| projects/industrial-site-preparation/img-4.jpg           | Galeri: Industrial  |
| project-3.png                                            | Galeri: Mining      |
| projects/port-development/img-4.jpg                      | Galeri: Port        |
| projects/residential-township/img-3.jpg                  | Galeri: Residential |
| projects/dam-reinforcement/img-1.jpg                     | Galeri: Dam         |

Mengganti foto: timpa file dengan nama yang sama, atau ubah path di
`src/data/site.js` (galeri) dan `src/data/equipment.js` (alat).
Kompres foto di bawah 500 KB per file agar halaman cepat.
