<!-- pages/index.vue -->
<script setup lang="ts">
    import { ref, computed } from 'vue'

    const searchQuery = ref('')
    const selectedLocation = ref('Semua Kota')

    const tarifHarian = ref < number > (250000)
    const durasiHari = ref < number > (5)
    const biayaTambahan = ref < number > (200000)

    const totalEstimasi = computed(() => {
        const tarif = Number(tarifHarian.value) || 0
        const hari = Number(durasiHari.value) || 0
        const tambahan = Number(biayaTambahan.value) || 0
        return tarif * hari + tambahan
    })

    const formatRupiah = (angka: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(angka)
    }

    const categories = [
        {
            title: 'STAND BAZAR',
            subtitle: 'Tenda & area kuliner terbuka',
            image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
        },
        {
            title: 'BOOTH PAMERAN',
            subtitle: 'Indoor expo & convention hall',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
        },
        {
            title: 'RUANG EVENT',
            subtitle: 'Aula seminar & festival komunitas',
            image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80',
        },
        {
            title: 'UNIT MALL',
            subtitle: 'Kios & island booth pusat belanja',
            image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=600&q=80',
        },
    ]

    // Disisakan 2 contoh utama
    const recommendations = [
        {
            id: 'grand-city-sby',
            name: 'Bazar Kuliner Grand City Surabaya',
            price: 'Rp 250.000/hari',
            specs: '3x3 m • 1300W • Surabaya Pusat',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
        },
        {
            id: 'jatim-expo-sby',
            name: 'Booth Pameran Jatim Expo (Denah Arena)',
            price: 'Rp 400.000/hari',
            specs: '3x3 m • 2200W • Wonocolo, Surabaya',
            image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=600&q=80',
        },
    ]

    const bookingSteps = ['Pilih Ruang', 'Isi Pengajuan', 'Upload Dokumen', 'Konfirmasi Penyedia']
    const ctaEmail = ref('')
</script>

<template>
    <div>
        <!-- HERO SECTION -->
        <section
            class="relative bg-gradient-to-b from-white via-[#F6F9FE] to-[#EEF4FC] pt-10 pb-14 border-b border-[#D9E4F2]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid lg:grid-cols-12 gap-10 items-center">
                    <div class="lg:col-span-6 space-y-5">
                        <p class="text-sm font-extrabold tracking-widest text-[#25549A] uppercase">
                            SMART TENANT
                        </p>
                        <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0B193C] leading-[1.12] tracking-tight">
                            TEMUKAN<br />RUANG USAHA
                        </h1>
                        <p class="font-serif text-lg sm:text-xl font-semibold text-[#132757]">
                            Ruang Usaha Tepat, Omzet Melesat.
                        </p>
                        <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                            Platform terintegrasi untuk UMKM dalam menemukan, membandingkan, dan menyewa
                            stand bazar, booth pameran, ruang event, hingga unit mall secara transparan.
                        </p>

                        <div class="flex flex-wrap items-center gap-3 pt-2">
                            <NuxtLink to="/denah"
                                class="px-6 py-3 rounded-full bg-[#0B193C] text-white text-sm font-semibold hover:bg-[#25549A] transition shadow-sm">
                                Pilih Booth via Denah Arena
                            </NuxtLink>
                            <a href="#kalkulator"
                                class="px-6 py-3 rounded-full bg-white text-[#0B193C] border border-[#D9E4F2] text-sm font-semibold hover:bg-[#EFF4FA] transition">
                                Hitung Estimasi Biaya
                            </a>
                        </div>
                    </div>

                    <div class="lg:col-span-6">
                        <div class="grid grid-cols-12 gap-4 items-center">
                            <div
                                class="col-span-8 relative rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                                <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                                    alt="Bazar Kuliner UMKM" class="w-full h-64 sm:h-72 object-cover" />
                                <div
                                    class="bg-white/95 backdrop-blur px-4 py-2 text-xs font-semibold text-[#0B193C] flex justify-between">
                                    <span>Bazar Kuliner Outdoor</span>
                                    <span class="text-[#25549A]">Surabaya &amp; Malang</span>
                                </div>
                            </div>
                            <div class="col-span-4 rounded-2xl overflow-hidden shadow-md border-4 border-white">
                                <img src="https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=500&q=80"
                                    alt="Unit Mall" class="w-full h-56 sm:h-64 object-cover" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Floating Search Bar -->
                <div
                    class="mt-10 bg-white p-3 rounded-2xl sm:rounded-full shadow-md border border-[#D9E4F2] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div class="flex-1 flex items-center gap-2.5 px-4 py-2 bg-[#EFF4FA]/60 rounded-full">
                        <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                        </svg>
                        <input v-model="searchQuery" type="text"
                            placeholder="Cari stand bazar, booth pameran, atau unit mall..."
                            class="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none" />
                    </div>

                    <div class="sm:w-56 flex items-center gap-2 px-4 py-2 bg-[#EFF4FA]/60 rounded-full">
                        <svg class="w-4 h-4 text-[#25549A] shrink-0" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 11a3 3 0 100-6 3 3 0 000 6z" />
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        <select v-model="selectedLocation"
                            class="w-full bg-transparent text-sm text-slate-700 font-medium focus:outline-none">
                            <option>Semua Kota</option>
                            <option>Surabaya</option>
                            <option>Malang</option>
                            <option>Sidoarjo</option>
                        </select>
                    </div>

                    <NuxtLink to="/denah"
                        class="px-7 py-2.5 rounded-full bg-[#25549A] text-white text-sm font-semibold hover:bg-[#0B193C] transition shrink-0 text-center">
                        Cari Ruang
                    </NuxtLink>
                </div>
            </div>
        </section>

        <!-- KATEGORI RUANG -->
        <section id="kategori" class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-[#25549A]">Eksplorasi Tipe</span>
                    <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#0B193C] mt-1">
                        4 Kategori Ruang Komersial Terpadu
                    </h2>
                </div>
                <p class="text-xs sm:text-sm text-slate-500 max-w-md">
                    Pilih jenis ruang usaha yang paling sesuai dengan skala produksi, kebutuhan daya listrik, dan target
                    pengunjung UMKM Anda.
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <NuxtLink v-for="cat in categories" :key="cat.title" to="/denah"
                    class="bg-white rounded-2xl overflow-hidden border border-[#D9E4F2] shadow-sm hover:shadow-md transition group cursor-pointer block">
                    <div class="h-36 overflow-hidden">
                        <img :src="cat.image" :alt="cat.title"
                            class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                    </div>
                    <div class="p-4 flex items-center justify-between">
                        <div>
                            <h3 class="text-sm font-extrabold text-[#0B193C] tracking-wide">{{ cat.title }}</h3>
                            <p class="text-xs text-slate-500 mt-0.5">{{ cat.subtitle }}</p>
                        </div>
                        <span
                            class="w-8 h-8 rounded-lg bg-[#EFF4FA] text-[#25549A] flex items-center justify-center font-bold text-sm">
                            →
                        </span>
                    </div>
                </NuxtLink>
            </div>
        </section>

        <!-- BANDINGKAN ATRIBUT & KALKULATOR -->
        <section id="bandingkan" class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div class="grid lg:grid-cols-12 gap-6">
                <div class="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#D9E4F2] shadow-sm">
                    <h3 class="text-lg font-bold text-[#0B193C]">01 / Bandingkan Atribut</h3>
                    <p class="text-xs text-slate-500 mt-1 mb-5">
                        Evaluasi spesifikasi teknis antar lokasi sebelum mengajukan sewa.
                    </p>

                    <div class="overflow-x-auto rounded-xl border border-[#D9E4F2]">
                        <table class="w-full text-left text-xs sm:text-sm">
                            <thead class="bg-[#EFF4FA] text-[#0B193C] font-bold">
                                <tr>
                                    <th class="py-3 px-4">Atribut</th>
                                    <th class="py-3 px-4">Bazar Kuliner Grand City</th>
                                    <th class="py-3 px-4">Booth Jatim Expo</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-[#D9E4F2] text-slate-700">
                                <tr>
                                    <td class="py-3 px-4 font-semibold text-slate-500">Tarif</td>
                                    <td class="py-3 px-4 font-bold text-[#0B193C]">Rp 250.000 / hari</td>
                                    <td class="py-3 px-4 font-bold text-[#0B193C]">Rp 400.000 / hari</td>
                                </tr>
                                <tr>
                                    <td class="py-3 px-4 font-semibold text-slate-500">Luas</td>
                                    <td class="py-3 px-4">3 x 3 m²</td>
                                    <td class="py-3 px-4">3 x 3 m²</td>
                                </tr>
                                <tr>
                                    <td class="py-3 px-4 font-semibold text-slate-500">Listrik</td>
                                    <td class="py-3 px-4 text-emerald-700 font-medium">✓ 1300 W</td>
                                    <td class="py-3 px-4 text-emerald-700 font-medium">✓ 2200 W</td>
                                </tr>
                                <tr>
                                    <td class="py-3 px-4 font-semibold text-slate-500">Jam Operasional</td>
                                    <td class="py-3 px-4">10.00 – 22.00 WIB</td>
                                    <td class="py-3 px-4">09.00 – 21.00 WIB</td>
                                </tr>
                                <tr>
                                    <td class="py-3 px-4 font-semibold text-slate-500">Fasilitas</td>
                                    <td class="py-3 px-4 text-emerald-700 font-medium">✓ Tenda + 2 Kursi</td>
                                    <td class="py-3 px-4 text-emerald-700 font-medium">✓ Partisi + Meja + 2 Kursi</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div id="kalkulator"
                    class="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#D9E4F2] shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 class="text-lg font-bold text-[#0B193C]">02 / Kalkulator Estimasi Biaya</h3>
                        <p class="text-xs text-slate-500 mt-1 mb-5">
                            Simulasi: (Tarif Harian × Durasi) + Biaya Tambahan = Total Estimasi
                        </p>

                        <div class="grid grid-cols-2 gap-3 mb-3">
                            <div>
                                <label class="block text-xs font-semibold text-slate-600 mb-1">Tarif / Hari (Rp)</label>
                                <input v-model.number="tarifHarian" type="number" min="0" step="50000"
                                    class="w-full px-3 py-2 rounded-lg border border-[#D9E4F2] text-sm font-semibold text-[#0B193C] focus:outline-none focus:border-[#25549A]" />
                            </div>
                            <div>
                                <label class="block text-xs font-semibold text-slate-600 mb-1">Durasi (Hari)</label>
                                <input v-model.number="durasiHari" type="number" min="1"
                                    class="w-full px-3 py-2 rounded-lg border border-[#D9E4F2] text-sm font-semibold text-[#0B193C] focus:outline-none focus:border-[#25549A]" />
                            </div>
                        </div>

                        <div class="mb-5">
                            <label class="block text-xs font-semibold text-slate-600 mb-1">
                                Biaya Tambahan (Listrik / Kebersihan) (Rp)
                            </label>
                            <input v-model.number="biayaTambahan" type="number" min="0" step="25000"
                                class="w-full px-3 py-2 rounded-lg border border-[#D9E4F2] text-sm font-semibold text-[#0B193C] focus:outline-none focus:border-[#25549A]" />
                        </div>
                    </div>

                    <div class="rounded-xl bg-[#EFF4FA] border border-[#D9E4F2] p-4">
                        <span class="text-xs font-medium text-slate-600">Total Estimasi Biaya</span>
                        <div class="text-2xl sm:text-3xl font-extrabold text-[#0B193C] mt-1">
                            {{ formatRupiah(totalEstimasi) }}
                        </div>
                        <div
                            class="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700 text-white text-[11px] font-semibold">
                            <span>✓ Transparan &amp; Tanpa Biaya Tersembunyi</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 03 / Alur Pemesanan Terstruktur -->
            <div
                class="bg-white rounded-2xl p-5 border border-[#D9E4F2] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h4 class="text-sm font-bold text-[#0B193C]">03 / Alur Pemesanan Terstruktur</h4>
                    <p class="text-xs text-slate-500 mt-0.5">
                        Proses ringkas dari pemilihan ruang hingga konfirmasi penyedia.
                    </p>
                </div>

                <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <template v-for="(step, idx) in bookingSteps" :key="step">
                        <span :class="[
                'px-3.5 py-2 rounded-full border',
                idx === bookingSteps.length - 1
                  ? 'bg-[#0B193C] text-white border-[#0B193C]'
                  : 'bg-[#EFF4FA] text-[#0B193C] border-[#D9E4F2]'
              ]">
                            {{ idx + 1 }}. {{ step }}
                        </span>
                        <span v-if="idx < bookingSteps.length - 1" class="text-slate-400">›</span>
                    </template>
                </div>
            </div>
        </section>

        <!-- REKOMENDASI RUANG (SISA 2 CONTOH) -->
        <section id="rekomendasi" class="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between mb-7">
                <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#0B193C]">
                    Rekomendasi Ruang Usaha Terpopuler
                </h2>
                <NuxtLink to="/denah" class="text-xs sm:text-sm font-semibold text-[#25549A] hover:underline">
                    Lihat Denah Interaktif →
                </NuxtLink>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <article v-for="item in recommendations" :key="item.id"
                    class="bg-white rounded-2xl overflow-hidden border border-[#D9E4F2] shadow-sm hover:shadow-md transition flex flex-col">
                    <img :src="item.image" :alt="item.name" class="w-full h-52 object-cover" />
                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <h3 class="text-lg font-bold text-[#0B193C]">{{ item.name }}</h3>
                            <p class="text-sm font-extrabold text-[#25549A] mt-1">{{ item.price }}</p>
                            <p class="text-xs text-slate-500 mt-1.5">{{ item.specs }}</p>
                        </div>

                        <div class="grid grid-cols-2 gap-2.5 mt-5">
                            <a href="#bandingkan"
                                class="py-2.5 px-3 rounded-full border border-[#D9E4F2] text-xs font-semibold text-[#0B193C] hover:bg-[#EFF4FA] transition text-center">
                                Bandingkan
                            </a>
                            <NuxtLink to="/denah"
                                class="py-2.5 px-3 rounded-full bg-[#0B193C] text-white text-xs font-semibold hover:bg-[#25549A] transition text-center">
                                Ajukan Sewa (Pilih Slot)
                            </NuxtLink>
                        </div>
                    </div>
                </article>
            </div>
        </section>

        <!-- VALUE PROPOSITION & TESTIMONIAL -->
        <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-12 gap-8 items-center">
                <div class="lg:col-span-5">
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80"
                        alt="Event Expo UMKM"
                        class="w-full h-64 object-cover rounded-2xl shadow-md border-4 border-white" />
                </div>

                <div class="lg:col-span-7 space-y-4">
                    <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#0B193C] leading-snug">
                        Membantu UMKM Memilih Lokasi Terbaik Berbasis Anggaran &amp; Target Pasar
                    </h2>
                    <p class="text-sm text-slate-600 leading-relaxed">
                        Smart Tenant menyajikan data kapasitas daya listrik, ukuran stand, jam operasional, serta
                        simulasi biaya sewa secara transparan agar pelaku UMKM terhindar dari risiko salah pilih lokasi.
                    </p>

                    <blockquote class="bg-white rounded-2xl p-5 border border-[#D9E4F2] shadow-sm">
                        <p class="text-xs sm:text-sm italic text-slate-700 leading-relaxed">
                            “Melalui Smart Tenant, kami bisa membandingkan tarif dan daya listrik antara bazar mall dan
                            pameran expo dalam hitungan menit. Pengajuan stand pun jauh lebih cepat dan terukur.”
                        </p>
                        <footer class="mt-3 flex items-center justify-between text-xs font-semibold text-[#0B193C]">
                            <span>— Sari Rahmawati, Pemilik Dapur Nusantara (UMKM Kuliner)</span>
                            <span class="text-[#25549A]">Mitra UMKM 2026</span>
                        </footer>
                    </blockquote>
                </div>
            </div>
        </section>

        <!-- BOTTOM CTA BANNER -->
        <section class="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
                class="bg-[#0B193C] rounded-3xl p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
                <div class="max-w-xl">
                    <h2 class="text-2xl sm:text-3xl font-bold text-white">
                        Siap Menemukan Ruang Usaha Anda?
                    </h2>
                    <p class="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                        Gabung bersama ratusan pelaku UMKM dan penyedia ruang komersial terverifikasi di seluruh
                        Indonesia.
                    </p>
                </div>

                <form @submit.prevent
                    class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                    <input v-model="ctaEmail" type="email" placeholder="Masukkan email UMKM Anda..."
                        class="px-4 py-3 rounded-full bg-white text-slate-900 text-sm placeholder-slate-400 min-w-[260px] focus:outline-none" />
                    <NuxtLink to="/denah"
                        class="px-6 py-3 rounded-full bg-[#25549A] hover:bg-blue-600 text-white text-sm font-semibold transition shrink-0 text-center">
                        Mulai Sekarang
                    </NuxtLink>
                </form>
            </div>
        </section>
    </div>
</template>