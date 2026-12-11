<!-- pages/dashboard.vue -->
<script setup lang="ts">
    definePageMeta({
            middleware: 'auth',
        })

        const { user, logout } = useAuth()
    import { ref } from 'vue'

    const activeTab = ref < 'history' | 'profile' > ('history')

    // Data Profil UMKM
    const profile = ref({
        ownerName: 'Sari Rahmawati',
        businessName: 'Dapur Nusantara UMKM',
        category: 'Kuliner & Minuman (F&B)',
        nib: '1209260048192',
        email: 'sari@dapurnusantara.id',
        phone: '0812-3456-7890',
        city: 'Surabaya, Jawa Timur',
        powerNeed: '1300 Watt',
    })

    const profileSaved = ref(false)
    const saveProfile = () => {
        profileSaved.value = true
        setTimeout(() => {
            profileSaved.value = false
        }, 3000)
    }

    // Data Riwayat Penyewaan Booth UMKM
    const rentalHistory = ref([
        {
            invoice: 'INV-2026-089',
            booth: 'Booth F06 - Kopi & Snack',
            venue: 'Jatim Expo Indoor Arena, Surabaya',
            dates: '18 – 20 Des 2026 (3 Hari)',
            total: 1350000,
            status: 'Terverifikasi / Lunas',
            statusType: 'paid',
        },
        {
            invoice: 'INV-2026-074',
            booth: 'Stan B04 - Bazar Kuliner',
            venue: 'Grand City Mall Surabaya',
            dates: '04 – 06 Des 2026 (3 Hari)',
            total: 900000,
            status: 'Selesai',
            statusType: 'done',
        },
    ])

    const formatRupiah = (val: number) => 'Rp ' + val.toLocaleString('id-ID')
</script>

<template>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Top Banner -->
        <div
            class="bg-white rounded-2xl border border-[#D9E4F2] p-6 mb-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <span
                    class="text-[11px] font-bold uppercase tracking-wider text-[#25549A] bg-[#EFF4FA] px-3 py-1 rounded-full">
                    Dashboard Pelaku UMKM
                </span>
                <h1 class="font-serif text-2xl font-bold text-[#0B193C] mt-2">
                    Halo, {{ profile.businessName }}
                </h1>
                <p class="text-xs text-slate-500 mt-0.5">
                    Pemilik: {{ profile.ownerName }} • NIB: {{ profile.nib }}
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <NuxtLink to="/denah"
                    class="px-5 py-2.5 rounded-full bg-[#0B193C] hover:bg-[#25549A] text-white text-xs font-bold transition">
                    + Sewa Booth Baru
                </NuxtLink>
                <button @click="logout()"
                    class="px-4 py-2.5 rounded-full border border-[#D9E4F2] text-xs font-semibold text-slate-600 hover:bg-slate-50 transition">
                    Keluar
                </button>
            </div>
        </div>

        <!-- Statistik Singkat -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Booth Aktif Mendatang</p>
                <p class="text-2xl font-extrabold text-[#0B193C] mt-1">1 Stan</p>
                <p class="text-[11px] text-emerald-600 font-semibold mt-1">Booth F06 (Jatim Expo)</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Total Riwayat Event</p>
                <p class="text-2xl font-extrabold text-[#0B193C] mt-1">{{ rentalHistory.length }} Event</p>
                <p class="text-[11px] text-slate-500 mt-1">Surabaya &amp; sekitarnya</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Total Investasi Sewa</p>
                <p class="text-2xl font-extrabold text-[#25549A] mt-1">Rp 2.250.000</p>
                <p class="text-[11px] text-slate-500 mt-1">100% Transparan tanpa biaya tersembunyi</p>
            </div>
        </div>

        <!-- Tab Navigasi -->
        <div class="flex gap-2 mb-5">
            <button type="button" @click="activeTab = 'history'" :class="[
          'px-5 py-2.5 rounded-full text-xs font-bold transition',
          activeTab === 'history'
            ? 'bg-[#25549A] text-white shadow-sm'
            : 'bg-white border border-[#D9E4F2] text-[#0B193C] hover:bg-[#EFF4FA]'
        ]">
                Riwayat Penyewaan Booth
            </button>
            <button type="button" @click="activeTab = 'profile'" :class="[
          'px-5 py-2.5 rounded-full text-xs font-bold transition',
          activeTab === 'profile'
            ? 'bg-[#25549A] text-white shadow-sm'
            : 'bg-white border border-[#D9E4F2] text-[#0B193C] hover:bg-[#EFF4FA]'
        ]">
                Profil Usaha UMKM
            </button>
        </div>

        <!-- TAB 1: RIWAYAT PENYEWAAN -->
        <div v-if="activeTab === 'history'"
            class="bg-white rounded-2xl border border-[#D9E4F2] shadow-sm overflow-hidden">
            <div class="p-5 border-b border-[#D9E4F2]">
                <h2 class="text-base font-bold text-[#0B193C]">Riwayat Transaksi &amp; Jadwal Booth</h2>
                <p class="text-xs text-slate-500 mt-0.5">Pantau status verifikasi dokumen dan bukti pemesanan stan Anda.
                </p>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="bg-[#EFF4FA] text-[#0B193C] font-bold">
                        <tr>
                            <th class="py-3.5 px-5">No. Invoice</th>
                            <th class="py-3.5 px-5">Booth &amp; Lokasi</th>
                            <th class="py-3.5 px-5">Jadwal Sewa</th>
                            <th class="py-3.5 px-5">Total Biaya</th>
                            <th class="py-3.5 px-5">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-[#D9E4F2]">
                        <tr v-for="item in rentalHistory" :key="item.invoice" class="hover:bg-slate-50/70">
                            <td class="py-4 px-5 font-mono font-bold text-[#25549A]">{{ item.invoice }}</td>
                            <td class="py-4 px-5">
                                <p class="font-bold text-[#0B193C]">{{ item.booth }}</p>
                                <p class="text-xs text-slate-500">{{ item.venue }}</p>
                            </td>
                            <td class="py-4 px-5 text-slate-700">{{ item.dates }}</td>
                            <td class="py-4 px-5 font-bold text-[#0B193C]">{{ formatRupiah(item.total) }}</td>
                            <td class="py-4 px-5">
                                <span :class="[
                    'px-3 py-1 rounded-full text-[11px] font-bold',
                    item.statusType === 'paid'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  ]">
                                    {{ item.status }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- TAB 2: PROFIL USAHA UMKM -->
        <div v-else class="bg-white rounded-2xl border border-[#D9E4F2] shadow-sm p-6 max-w-3xl">
            <h2 class="text-base font-bold text-[#0B193C]">Informasi &amp; Legalitas UMKM</h2>
            <p class="text-xs text-slate-500 mt-0.5 mb-5">
                Data ini otomatis dilampirkan saat Anda mengajukan sewa booth kepada penyedia ruang.
            </p>

            <form @submit.prevent="saveProfile" class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">Nama Pemilik</label>
                    <input v-model="profile.ownerName" type="text"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">Nama Brand / Usaha</label>
                    <input v-model="profile.businessName" type="text"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">Kategori Produk</label>
                    <input v-model="profile.category" type="text"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">Nomor Induk Berusaha (NIB)</label>
                    <input v-model="profile.nib" type="text"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">Email Kontak</label>
                    <input v-model="profile.email" type="email"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div>
                    <label class="block font-bold text-[#0B193C] mb-1">No. WhatsApp</label>
                    <input v-model="profile.phone" type="text"
                        class="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E4F2]" />
                </div>
                <div class="sm:col-span-2 flex items-center gap-3 pt-2">
                    <button type="submit"
                        class="px-6 py-2.5 rounded-full bg-[#0B193C] hover:bg-[#25549A] text-white font-bold transition">
                        Simpan Perubahan Profil
                    </button>
                    <span v-if="profileSaved" class="text-emerald-700 font-semibold">
                        ✓ Profil UMKM berhasil diperbarui!
                    </span>
                </div>
            </form>
        </div>
    </div>
</template>