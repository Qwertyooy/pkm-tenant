<!-- components/AppFooter.vue -->
<template>
    <footer class="bg-navy-900 text-white border-t border-white/10">
        <div
            class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
                <h3 class="font-serif font-bold text-lg tracking-wide">
                    ASCENT (Akses Smart Commercial Environment Niaga Tenant) - PKM-KC 2026
                </h3>
                <p class="text-sm text-slate-300 mt-1">
                    © 2026 ASCENT PKM-KC. Hak Cipta Dilindungi.
                </p>
            </div>

            <nav class="flex flex-wrap items-center gap-6 text-sm text-slate-200 font-medium">
                <NuxtLink to="/tentang" class="hover:text-white transition">Tentang</NuxtLink>
                <a href="#kategori" class="hover:text-white transition">Kategori</a>
                <a href="#bandingkan" class="hover:text-white transition">Fitur</a>
                <NuxtLink to="/kontak" class="hover:text-white transition">Kontak</NuxtLink>
                <NuxtLink to="/panduan" class="hover:text-white transition">Panduan</NuxtLink>
            </nav>
        </div>
    </footer>
</template>
