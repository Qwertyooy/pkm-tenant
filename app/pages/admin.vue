<!-- pages/admin.vue -->
<script setup lang="ts">
    definePageMeta({
            middleware: 'auth',
        })

        const { user, logout } = useAuth()
    import { ref, computed } from 'vue'

    const filterStatus = ref < 'all' | 'sold' | 'pending' | 'available' > ('all')

    const boothInventory = ref([
        {
            code: 'F01',
            zone: 'Kuliner & F&B',
            size: '3x3m',
            price: 450000,
            status: 'sold',
            tenant: 'Es Teh Nusantara',
            duration: '3 Hari',
            revenue: 1500000,
        },
        {
            code: 'F06',
            zone: 'Kuliner & F&B',
            size: '3x3m',
            price: 400000,
            status: 'pending',
            tenant: 'Dapur Nusantara UMKM',
            duration: '3 Hari',
            revenue: 1350000,
        },
        {
            code: 'F09',
            zone: 'Kuliner & F&B',
            size: '3x3m',
            price: 400000,
            status: 'available',
            tenant: '-',
            duration: '-',
            revenue: 0,
        },
        {
            code: 'M01',
            zone: 'UMKM & Merch',
            size: '3x3m',
            price: 350000,
            status: 'sold',
            tenant: 'Batik Tulis Madura',
            duration: '3 Hari',
            revenue: 1200000,
        },
        {
            code: 'M24',
            zone: 'UMKM & Merch',
            size: '3x3m',
            price: 400000,
            status: 'available',
            tenant: '-',
            duration: '-',
            revenue: 0,
        },
        {
            code: 'S01',
            zone: 'Sponsor & Expo',
            size: '4x3m',
            price: 600000,
            status: 'sold',
            tenant: 'Bank Jatim Syariah',
            duration: '3 Hari',
            revenue: 1950000,
        },
    ])

    const filteredBooths = computed(() => {
        if (filterStatus.value === 'all') return boothInventory.value
        return boothInventory.value.filter((b) => b.status === filterStatus.value)
    })

    const totalSold = computed(() => boothInventory.value.filter((b) => b.status === 'sold').length)
    const totalPending = computed(() => boothInventory.value.filter((b) => b.status === 'pending').length)
    const totalAvailable = computed(() => boothInventory.value.filter((b) => b.status === 'available').length)
    const totalRevenue = computed(() =>
        boothInventory.value.filter((b) => b.status === 'sold').reduce((sum, b) => sum + b.revenue, 0)
    )

    const approveBooking = (code: string) => {
        const item = boothInventory.value.find((b) => b.code === code)
        if (item) {
            item.status = 'sold'
        }
    }

    const formatRupiah = (val: number) => 'Rp ' + val.toLocaleString('id-ID')
</script>

<template>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div
            class="bg-white rounded-2xl border border-[#D9E4F2] p-6 mb-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <span
                    class="text-[11px] font-bold uppercase tracking-wider text-white bg-[#0B193C] px-3 py-1 rounded-full">
                    Admin Pemilik Ruang
                </span>
                <h1 class="font-serif text-2xl font-bold text-[#0B193C] mt-2">
                    Monitoring Penjualan Booth — Jatim Expo Arena
                </h1>
                <p class="text-xs text-slate-500 mt-0.5">
                    Pantau slot terjual, konfirmasi pengajuan UMKM, dan laporan pendapatan real-time.
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <NuxtLink to="/denah"
                    class="px-5 py-2.5 rounded-full bg-[#EFF4FA] hover:bg-[#25549A] text-[#0B193C] hover:text-white text-xs font-bold transition">
                    Lihat Denah Arena
                </NuxtLink>
                <button @click="logout()"
                    class="px-4 py-2.5 rounded-full border border-[#D9E4F2] text-xs font-semibold text-slate-600 hover:bg-slate-50 transition">
                    Keluar
                </button>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Booth Terjual (Lunas)</p>
                <p class="text-2xl font-extrabold text-emerald-700 mt-1">{{ totalSold }} Booth</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Menunggu Konfirmasi</p>
                <p class="text-2xl font-extrabold text-amber-600 mt-1">{{ totalPending }} Pengajuan</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Booth Masih Tersedia</p>
                <p class="text-2xl font-extrabold text-[#0B193C] mt-1">{{ totalAvailable }} Booth</p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-[#D9E4F2] shadow-sm">
                <p class="text-xs text-slate-500">Total Pendapatan Terkonfirmasi</p>
                <p class="text-xl font-extrabold text-[#25549A] mt-1">{{ formatRupiah(totalRevenue) }}</p>
            </div>
        </div>

        <!-- Filter & Tabel Status Booth -->
        <div class="bg-white rounded-2xl border border-[#D9E4F2] shadow-sm overflow-hidden">
            <div class="p-5 border-b border-[#D9E4F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 class="text-base font-bold text-[#0B193C]">Daftar Status Slot Tenant</h2>
                    <p class="text-xs text-slate-500">Klik tombol "Konfirmasi Terjual" pada pengajuan baru untuk
                        mengunci booth.</p>
                </div>

                <div class="flex flex-wrap gap-1.5 text-xs font-bold">
                    <button type="button" @click="filterStatus = 'all'"
                        :class="['px-3.5 py-1.5 rounded-full', filterStatus === 'all' ? 'bg-[#0B193C] text-white' : 'bg-[#EFF4FA] text-slate-700']">
                        Semua
                    </button>
                    <button type="button" @click="filterStatus = 'sold'"
                        :class="['px-3.5 py-1.5 rounded-full', filterStatus === 'sold' ? 'bg-emerald-700 text-white' : 'bg-[#EFF4FA] text-slate-700']">
                        Terjual
                    </button>
                    <button type="button" @click="filterStatus = 'pending'"
                        :class="['px-3.5 py-1.5 rounded-full', filterStatus === 'pending' ? 'bg-amber-600 text-white' : 'bg-[#EFF4FA] text-slate-700']">
                        Menunggu
                    </button>
                    <button type="button" @click="filterStatus = 'available'"
                        :class="['px-3.5 py-1.5 rounded-full', filterStatus === 'available' ? 'bg-[#25549A] text-white' : 'bg-[#EFF4FA] text-slate-700']">
                        Tersedia
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs sm:text-sm">
                    <thead class="bg-[#EFF4FA] text-[#0B193C] font-bold">
                        <tr>
                            <th class="py-3.5 px-5">Kode Booth</th>
                            <th class="py-3.5 px-5">Zona &amp; Ukuran</th>
                            <th class="py-3.5 px-5">Penyewa UMKM</th>
                            <th class="py-3.5 px-5">Nilai Transaksi</th>
                            <th class="py-3.5 px-5">Status Penjualan</th>
                            <th class="py-3.5 px-5 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-[#D9E4F2]">
                        <tr v-for="b in filteredBooths" :key="b.code" class="hover:bg-slate-50/70">
                            <td class="py-4 px-5 font-extrabold text-[#0B193C]">{{ b.code }}</td>
                            <td class="py-4 px-5">
                                <p class="font-semibold text-slate-800">{{ b.zone }}</p>
                                <p class="text-xs text-slate-500">Ukuran {{ b.size }} • {{ formatRupiah(b.price) }}/hr
                                </p>
                            </td>
                            <td class="py-4 px-5 font-medium text-slate-700">
                                {{ b.tenant }} <span v-if="b.duration !== '-'" class="text-xs text-slate-400">({{
                                    b.duration }})</span>
                            </td>
                            <td class="py-4 px-5 font-bold text-[#0B193C]">
                                {{ b.revenue > 0 ? formatRupiah(b.revenue) : '-' }}
                            </td>
                            <td class="py-4 px-5">
                                <span v-if="b.status === 'sold'"
                                    class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                                    ✓ Terjual
                                </span>
                                <span v-else-if="b.status === 'pending'"
                                    class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                                    ⏳ Menunggu Konfirmasi
                                </span>
                                <span v-else
                                    class="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold">
                                    Tersedia
                                </span>
                            </td>
                            <td class="py-4 px-5 text-right">
                                <button v-if="b.status === 'pending'" type="button" @click="approveBooking(b.code)"
                                    class="px-4 py-1.5 rounded-full bg-[#0B193C] hover:bg-emerald-700 text-white text-xs font-bold transition">
                                    Konfirmasi Terjual
                                </button>
                                <span v-else class="text-xs text-slate-400">—</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>