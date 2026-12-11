<!-- components/AppHeader.vue -->
<script setup lang="ts">
    const route = useRoute()
    const { user, isLoggedIn } = useAuth()

    // Ambil nama depan user agar ringkas di navbar
    const firstName = computed(() => {
        if (!user.value?.name) return ''
        return user.value.name.split(' ')[0]
    })

    // Arahkan otomatis ke dashboard sesuai role
    const dashboardRoute = computed(() => {
        return user.value?.role === 'owner' ? '/admin' : '/dashboard'
    })

    // Fungsi mengecek apakah tab menu sedang aktif
    const isActiveTab = (path: string, hash = '') => {
        if (hash) {
            return route.path === '/' && route.hash === hash
        }
        if (path === '/') {
            return route.path === '/' && !route.hash
        }
        return route.path.startsWith(path)
    }

    // Class dinamis untuk tab aktif vs tidak aktif
    const navLinkClass = (active: boolean) => {
        return active
            ? 'text-[#0B193C] font-bold border-b-2 border-[#0B193C] pb-1 transition'
            : 'text-slate-600 font-medium hover:text-[#0B193C] pb-1 border-b-2 border-transparent transition'
    }
</script>

<template>
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#D9E4F2]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-4">
            <!-- Top Bar -->
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5 text-xs">
                <div
                    class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF4FA] border border-[#D9E4F2] text-[#0B193C] font-semibold tracking-wide">
                    <span class="text-[#25549A]">✦</span>
                    <span>PROGRAM PKM-KC 2026 • PEMERATAAN EKONOMI UMKM</span>
                </div>
                <div class="font-mono text-[#25549A] font-medium hidden sm:block">
                    Surabaya &nbsp;•&nbsp; Malang &nbsp;•&nbsp; Jawa Timur &amp; Nasional
                </div>
            </div>

            <!-- Main Navigation -->
            <div class="flex items-center justify-between gap-4">
                <!-- Logo -->
                <NuxtLink to="/" class="flex items-center gap-3 group">
                    <div
                        class="w-10 h-10 rounded-full bg-[#0B193C] flex items-center justify-center text-white shadow-sm group-hover:bg-[#25549A] transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M3 9l9-6 9 6v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10" />
                        </svg>
                    </div>
                    <span class="font-serif font-bold text-xl tracking-tight text-[#0B193C]">
                        SMART TENANT
                    </span>
                </NuxtLink>

                <!-- Nav Links -->
                <nav class="hidden lg:flex items-center gap-7 text-sm">
                    <NuxtLink to="/" :class="navLinkClass(isActiveTab('/'))">
                        Beranda
                    </NuxtLink>

                    <NuxtLink to="/denah" :class="navLinkClass(isActiveTab('/denah'))">
                        Denah Arena
                    </NuxtLink>

                    <NuxtLink to="/#kategori" :class="navLinkClass(isActiveTab('/', '#kategori'))">
                        Kategori Ruang
                    </NuxtLink>

                    <NuxtLink to="/#bandingkan" :class="navLinkClass(isActiveTab('/', '#bandingkan'))">
                        Bandingkan Atribut
                    </NuxtLink>

                    <NuxtLink to="/#kalkulator" :class="navLinkClass(isActiveTab('/', '#kalkulator'))">
                        Kalkulator Biaya
                    </NuxtLink>

                    <NuxtLink :to="isLoggedIn ? dashboardRoute : '/login'"
                        :class="navLinkClass(isActiveTab('/dashboard') || isActiveTab('/admin') || isActiveTab('/login'))">
                        {{ user?.role === 'owner' ? 'Panel Admin' : 'Dashboard UMKM' }}
                    </NuxtLink>
                </nav>

                <!-- Profile / Auth Button -->
                <div class="flex items-center gap-2">
                    <!-- Jika SUDAH Login -->
                    <NuxtLink v-if="isLoggedIn" :to="dashboardRoute"
                        class="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-[#EFF4FA] border border-[#D9E4F2] hover:bg-[#0B193C] hover:text-white text-[#0B193C] transition group">
                        <span
                            class="w-7 h-7 rounded-full bg-[#25549A] text-white text-xs font-bold flex items-center justify-center">
                            {{ firstName.charAt(0).toUpperCase() }}
                        </span>
                        <div class="text-left leading-tight">
                            <p class="text-xs font-bold">Halo, {{ firstName }}</p>
                            <p class="text-[10px] opacity-75">
                                {{ user?.role === 'owner' ? 'Pemilik Ruang' : 'Akun UMKM' }}
                            </p>
                        </div>
                    </NuxtLink>

                    <!-- Jika BELUM Login -->
                    <NuxtLink v-else to="/login" aria-label="Masuk ke Akun"
                        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EFF4FA] border border-[#D9E4F2] text-[#0B193C] hover:bg-[#0B193C] hover:text-white text-xs font-bold transition">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>Masuk</span>
                    </NuxtLink>
                </div>
            </div>
        </div>
    </header>
</template>