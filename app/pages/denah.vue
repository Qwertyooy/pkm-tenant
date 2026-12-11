<!-- pages/denah.vue -->
<script setup lang="ts">
    import { ref, computed } from 'vue'

    // 1. Filter Layer Checkbox
    const layers = ref({
        stage: true,
        gate: true,
        fnb: true,
        umkm: true,
        sponsor: true,
        fasilitas: true,
    })

    // 2. View Switcher (Dekat Panggung vs Dekat Gate)
    const activeView = ref < 'indoor' | 'gate' > ('indoor')

    // 3. Zoom Denah
    const currentZoom = ref(1)
    const zoomMap = (delta: number) => {
        currentZoom.value = Math.min(Math.max(0.8, Number((currentZoom.value + delta).toFixed(1))), 1.4)
    }
    const resetZoom = () => {
        currentZoom.value = 1
    }

    // 4. Tooltip Hover
    const tooltip = ref({
        visible: false,
        title: '',
        price: 0,
    })
    const showTip = (title: string, price: number) => {
        tooltip.value = { visible: true, title, price }
    }
    const hideTip = () => {
        tooltip.value.visible = false
    }

    // 5. Posisi Melingkar Presisi (Pusat cx=300, cy=285)
    const polarToCartesian = (cx: number, cy: number, radius: number, angleInDegrees: number) => {
        const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0
        return {
            x: cx + radius * Math.cos(angleInRadians),
            y: cy + radius * Math.sin(angleInRadians),
        }
    }

    const fnbBooths = [
        { id: 'F01', name: 'Booth F01 - Minuman Segar', price: 450000, crowd: 'Sangat Tinggi (Dekat Stage)', size: '3x3m', angle: 312 },
        { id: 'F04', name: 'Booth F04 - Makanan Berat', price: 450000, crowd: 'Sangat Tinggi (Ring 1 Kiri)', size: '3x3m', angle: 298 },
        { id: 'F06', name: 'Booth F06 - Kopi & Snack', price: 400000, crowd: 'Tinggi (Ring 1 Kiri)', size: '3x3m', angle: 284 },
        { id: 'F09', name: 'Booth F09 - Jajanan Viral', price: 400000, crowd: 'Tinggi (Ring 1 Kiri)', size: '3x3m', angle: 270 },
        { id: 'F12', name: 'Booth F12 - Dessert & Es', price: 375000, crowd: 'Tinggi (Tengah Kiri)', size: '3x3m', angle: 256 },
        { id: 'F15', name: 'Booth F15 - Aneka Mie', price: 375000, crowd: 'Tinggi (Bawah Kiri)', size: '3x3m', angle: 242 },
        { id: 'F18', name: 'Booth F18 - Kuliner Nusantara', price: 350000, crowd: 'Tinggi (Dekat Gate)', size: '3x3m', angle: 228 },
        { id: 'F20', name: 'Booth F20 - Ayam & Ricebox', price: 350000, crowd: 'Sangat Tinggi (Gate Kiri)', size: '3x3m', angle: 214 },
    ].map((b) => ({
        ...b,
        category: 'Kuliner & F&B',
        pos: polarToCartesian(300, 285, 162, b.angle),
    }))

    const sponsorBooths = [
        { id: 'S01', name: 'Booth S01 - Sponsor Utama', price: 600000, crowd: 'Sangat Tinggi (VIP Ring)', size: '4x3m', angle: 54 },
        { id: 'S03', name: 'Booth S03 - Otomotif & Tech', price: 550000, crowd: 'Tinggi (Ring Dalam)', size: '4x3m', angle: 72 },
        { id: 'S05', name: 'Booth S05 - Perbankan & Fintech', price: 550000, crowd: 'Tinggi (Ring Dalam)', size: '4x3m', angle: 90 },
        { id: 'S08', name: 'Booth S08 - Brand Partner', price: 500000, crowd: 'Tinggi (Ring Dalam)', size: '3x3m', angle: 108 },
        { id: 'S10', name: 'Booth S10 - Exhibition', price: 500000, crowd: 'Tinggi (Ring Dalam)', size: '3x3m', angle: 126 },
    ].map((b) => ({
        ...b,
        category: 'Sponsor & Expo',
        pos: polarToCartesian(300, 285, 132, b.angle),
    }))

    const umkmBooths = [
        { id: 'M01', name: 'Booth M01 - Fashion Lokal', price: 350000, crowd: 'Tinggi (Dekat Stage Kanan)', size: '3x3m', angle: 48 },
        { id: 'M05', name: 'Booth M05 - Kriya & Handmade', price: 325000, crowd: 'Tinggi (Ring 1 Kanan)', size: '3x3m', angle: 64 },
        { id: 'M10', name: 'Booth M10 - Aksesoris & Merch', price: 300000, crowd: 'Sedang-Tinggi', size: '2x2m', angle: 80 },
        { id: 'M15', name: 'Booth M15 - Kosmetik Lokal', price: 300000, crowd: 'Sedang-Tinggi', size: '2x2m', angle: 96 },
        { id: 'M19', name: 'Booth M19 - Produk Kreatif', price: 275000, crowd: 'Tinggi (Jalur Gate)', size: '2x2m', angle: 112 },
        { id: 'M22', name: 'Booth M22 - Distro & Apparel', price: 350000, crowd: 'Sangat Tinggi (Gate Utama)', size: '3x3m', angle: 128 },
        { id: 'M24', name: 'Booth M24 - Oleh-Oleh Khas', price: 400000, crowd: 'Sangat Tinggi (Pintu Utama)', size: '3x3m', angle: 144 },
    ].map((b) => ({
        ...b,
        category: 'UMKM & Merchandise',
        pos: polarToCartesian(300, 285, 174, b.angle),
    }))

    // 6. Booth Terpilih & Kalkulator
    const selectedBooth = ref({
        id: 'F06',
        name: 'Booth F06 - Kopi & Snack',
        category: 'Kuliner & F&B',
        price: 400000,
        crowd: 'Tinggi (Ring 1 Kiri)',
        size: '3x3m',
    })

    const rentDuration = ref < number > (3)
    const extraFee = 150000

    const subtotal = computed(() => selectedBooth.value.price * Math.max(1, Number(rentDuration.value) || 1))
    const grandTotal = computed(() => subtotal.value + extraFee)

    const formatRupiah = (val: number) => 'Rp ' + val.toLocaleString('id-ID')

    const selectBooth = (booth: { id: string; name: string; category: string; price: number; crowd: string; size: string }) => {
        selectedBooth.value = { ...booth }
        bookingSuccess.value = false
    }

    const switchView = (type: 'indoor' | 'gate') => {
        activeView.value = type
        if (type === 'indoor') {
            selectBooth(fnbBooths[0])
        } else {
            selectBooth(umkmBooths[umkmBooths.length - 1])
        }
    }

    const bookingSuccess = ref(false)
    const submitBooking = () => {
        bookingSuccess.value = true
    }

    const printLayout = () => {
        window.print()
    }
</script>

<template>
    <div class="denah-container">
        <!-- Top Header & Filter Pills -->
        <div class="denah-topbar">
            <div class="denah-topbar-left">
                <NuxtLink to="/" class="btn-back">
                    ← Beranda
                </NuxtLink>

                <div class="pill-group">
                    <button type="button" @click="switchView('indoor')"
                        :class="['pill-btn', activeView === 'indoor' ? 'pill-active' : '']">
                        Dekat Panggung
                    </button>
                    <button type="button" @click="switchView('gate')"
                        :class="['pill-btn', activeView === 'gate' ? 'pill-active' : '']">
                        Dekat Gate Masuk
                    </button>
                </div>
            </div>

            <p class="topbar-hint">
                Klik kotak booth pada denah melingkar untuk melihat detail &amp; menghitung estimasi biaya sewa.
            </p>
        </div>

        <!-- 3-COLUMN ARENA DASHBOARD -->
        <div class="arena-grid">
            <!-- KOLOM KIRI: FILTER AREA & INFO INDOOR -->
            <aside class="side-col">
                <div class="card-box">
                    <h3 class="card-heading">Filter Area &amp; Fasilitas</h3>
                    <div class="filter-list">
                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #2D6287"></span>
                                <span>Panggung Utama</span>
                            </span>
                            <input v-model="layers.stage" type="checkbox" />
                        </label>

                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #D9383A"></span>
                                <span>Gate In &amp; Out</span>
                            </span>
                            <input v-model="layers.gate" type="checkbox" />
                        </label>

                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #FFC107"></span>
                                <span>Kuliner &amp; F&amp;B</span>
                            </span>
                            <input v-model="layers.fnb" type="checkbox" />
                        </label>

                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #28A745"></span>
                                <span>Pameran &amp; UMKM</span>
                            </span>
                            <input v-model="layers.umkm" type="checkbox" />
                        </label>

                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #8E44AD"></span>
                                <span>Sponsor &amp; Expo</span>
                            </span>
                            <input v-model="layers.sponsor" type="checkbox" />
                        </label>

                        <label class="filter-item">
                            <span class="filter-label">
                                <span class="color-dot" style="background: #17A2B8"></span>
                                <span>Fasilitas Umum</span>
                            </span>
                            <input v-model="layers.fasilitas" type="checkbox" />
                        </label>
                    </div>
                </div>

                <div class="card-box">
                    <h3 class="card-heading">Info Area Indoor</h3>
                    <div class="info-list">
                        <div>
                            <p class="info-sub">Kapasitas Maksimal</p>
                            <p class="info-val">5.000 Pengunjung</p>
                        </div>
                        <div>
                            <p class="info-sub">Total Slot Tenant</p>
                            <p class="info-val">54 Booth Indoor</p>
                        </div>
                        <div>
                            <p class="info-sub">Zona Tersedia</p>
                            <p class="info-val">Main Arena, Ring 1 &amp; Ring 2</p>
                        </div>
                    </div>
                </div>
            </aside>

            <!-- KOLOM TENGAH: DENAH MELINGKAR INTERAKTIF SVG -->
            <section class="center-col card-box">
                <div class="map-header">
                    <span class="badge-blue">Denah Jatim Expo Arena</span>
                    <span class="zoom-text">Zoom: {{ Math.round(currentZoom * 100) }}%</span>
                </div>

                <!-- Tooltip Hover Mengambang -->
                <div v-if="tooltip.visible" class="map-tooltip">
                    <p class="tooltip-title">{{ tooltip.title }}</p>
                    <p class="tooltip-sub">{{ formatRupiah(tooltip.price) }}/hari • Klik untuk pilih</p>
                </div>

                <!-- SVG DENAH ARENA -->
                <div class="svg-wrapper">
                    <svg viewBox="0 0 600 570" :style="{ transform: `scale(${currentZoom})` }" class="arena-svg">
                        <circle cx="300" cy="285" r="245" fill="#F8FAFC" stroke="#1E293B" stroke-width="4" />
                        <circle cx="300" cy="285" r="205" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"
                            stroke-dasharray="6,4" />
                        <circle cx="300" cy="285" r="105" fill="#EFF4FA" stroke="#CBD5E1" stroke-width="1.5" />

                        <text x="300" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="#475569"
                            letter-spacing="1">
                            BACKSTAGE &amp; VIP ROOM
                        </text>
                        <text x="80" y="285" text-anchor="middle" font-size="8" font-weight="700" fill="#64748B"
                            transform="rotate(-90 80 285)">
                            KORIDOR BARAT (F&amp;B)
                        </text>
                        <text x="520" y="285" text-anchor="middle" font-size="8" font-weight="700" fill="#64748B"
                            transform="rotate(90 520 285)">
                            KORIDOR TIMUR (UMKM)
                        </text>

                        <text x="300" y="278" text-anchor="middle" font-size="11" font-weight="800" fill="#0B193C">
                            AREA FESTIVAL
                        </text>
                        <text x="300" y="293" text-anchor="middle" font-size="9" font-weight="600" fill="#25549A">
                            (STANDING AREA)
                        </text>

                        <!-- LAYER 1: PANGGUNG UTAMA -->
                        <g v-show="layers.stage" class="svg-booth"
                            @mouseover="showTip('Panggung Utama / Main Stage', 1500000)" @mouseout="hideTip()"
                            @click="selectBooth({ id: 'STAGE', name: 'Panggung Utama VIP', category: 'Stage & Aktivasi', price: 1500000, crowd: 'Pusat Keramaian', size: '10x8m' })">
                            <rect x="230" y="82" width="140" height="66" rx="8" fill="#2D6287" stroke="#0B193C"
                                stroke-width="2" />
                            <rect x="208" y="96" width="18" height="40" rx="3" fill="#475569" />
                            <rect x="374" y="96" width="18" height="40" rx="3" fill="#475569" />
                            <text x="300" y="113" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">
                                PANGGUNG UTAMA
                            </text>
                            <text x="300" y="127" text-anchor="middle" font-size="8.5" font-weight="600" fill="#BAE6FD">
                                MAIN STAGE
                            </text>
                        </g>

                        <!-- LAYER 2: BOOTH KULINER & F&B -->
                        <g v-show="layers.fnb">
                            <g v-for="booth in fnbBooths" :key="booth.id" class="svg-booth"
                                @mouseover="showTip(booth.name, booth.price)" @mouseout="hideTip()"
                                @click="selectBooth(booth)">
                                <rect :x="booth.pos.x - 14" :y="booth.pos.y - 14" width="28" height="28" rx="5"
                                    fill="#FFC107" :stroke="selectedBooth.id === booth.id ? '#0B193C' : '#B45309'"
                                    :stroke-width="selectedBooth.id === booth.id ? '3' : '1.5'" />
                                <text :x="booth.pos.x" :y="booth.pos.y + 3" text-anchor="middle" font-size="8.5"
                                    font-weight="800" fill="#0B193C">
                                    {{ booth.id }}
                                </text>
                            </g>
                        </g>

                        <!-- LAYER 3: BOOTH SPONSOR & EXPO -->
                        <g v-show="layers.sponsor">
                            <g v-for="booth in sponsorBooths" :key="booth.id" class="svg-booth"
                                @mouseover="showTip(booth.name, booth.price)" @mouseout="hideTip()"
                                @click="selectBooth(booth)">
                                <rect :x="booth.pos.x - 13" :y="booth.pos.y - 13" width="26" height="26" rx="5"
                                    fill="#8E44AD" :stroke="selectedBooth.id === booth.id ? '#0B193C' : '#581C87'"
                                    :stroke-width="selectedBooth.id === booth.id ? '3' : '1.5'" />
                                <text :x="booth.pos.x" :y="booth.pos.y + 3" text-anchor="middle" font-size="8"
                                    font-weight="800" fill="#FFFFFF">
                                    {{ booth.id }}
                                </text>
                            </g>
                        </g>

                        <!-- LAYER 4: BOOTH UMKM & MERCHANDISE -->
                        <g v-show="layers.umkm">
                            <g v-for="booth in umkmBooths" :key="booth.id" class="svg-booth"
                                @mouseover="showTip(booth.name, booth.price)" @mouseout="hideTip()"
                                @click="selectBooth(booth)">
                                <rect :x="booth.pos.x - 14" :y="booth.pos.y - 14" width="28" height="28" rx="5"
                                    fill="#28A745" :stroke="selectedBooth.id === booth.id ? '#0B193C' : '#14532D'"
                                    :stroke-width="selectedBooth.id === booth.id ? '3' : '1.5'" />
                                <text :x="booth.pos.x" :y="booth.pos.y + 3" text-anchor="middle" font-size="8.5"
                                    font-weight="800" fill="#FFFFFF">
                                    {{ booth.id }}
                                </text>
                            </g>
                        </g>

                        <!-- LAYER 5: FASILITAS UMUM -->
                        <g v-show="layers.fasilitas">
                            <rect x="205" y="425" width="52" height="32" rx="6" fill="#E0F2FE" stroke="#17A2B8"
                                stroke-width="1.5" />
                            <text x="231" y="444" text-anchor="middle" font-size="8" font-weight="700"
                                fill="#0E7490">Pos Medis</text>

                            <rect x="343" y="425" width="52" height="32" rx="6" fill="#CFFAFE" stroke="#17A2B8"
                                stroke-width="1.5" />
                            <text x="369" y="444" text-anchor="middle" font-size="8" font-weight="700"
                                fill="#155E75">Info Desk</text>
                        </g>

                        <!-- LAYER 6: GATE IN & OUT -->
                        <g v-show="layers.gate">
                            <rect x="272" y="492" width="56" height="38" fill="#FFFFFF" />
                            <path d="M290 528 L290 492 M284 500 L290 492 L296 500" stroke="#D9383A" stroke-width="3.5"
                                fill="none" stroke-linecap="round" />
                            <path d="M310 492 L310 528 M304 520 L310 528 L316 520" stroke="#D9383A" stroke-width="3.5"
                                fill="none" stroke-linecap="round" />
                            <text x="300" y="546" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0B193C">
                                GATE IN &amp; GATE OUT
                            </text>
                            <text x="300" y="558" text-anchor="middle" font-size="7.5" font-weight="600" fill="#64748B">
                                AKSES UTAMA PENGUNJUNG
                            </text>
                        </g>
                    </svg>
                </div>

                <!-- Kontrol Zoom Bawah -->
                <div class="map-footer">
                    <span class="map-note">
                        Booth aktif ditandai garis tepi tebal (<strong>{{ selectedBooth.id }}</strong>)
                    </span>
                    <div class="zoom-controls">
                        <button type="button" @click="zoomMap(-0.1)" class="zoom-btn">−</button>
                        <button type="button" @click="resetZoom" class="zoom-reset">Reset</button>
                        <button type="button" @click="zoomMap(0.1)" class="zoom-btn">+</button>
                    </div>
                </div>
            </section>

            <!-- KOLOM KANAN: DETAIL STAN TERPILIH & KALKULATOR -->
            <aside class="side-col">
                <div class="card-box">
                    <div class="status-row">
                        <span class="badge-blue">Stan Terpilih</span>
                        <span class="status-avail">● Tersedia</span>
                    </div>

                    <h3 class="booth-title">{{ selectedBooth.name }}</h3>

                    <div class="spec-box">
                        <div class="spec-row">
                            <span class="spec-label">Zona</span>
                            <span class="spec-val">{{ selectedBooth.category }}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Ukuran</span>
                            <span class="spec-val">{{ selectedBooth.size }}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Trafik</span>
                            <span class="spec-val text-green">{{ selectedBooth.crowd }}</span>
                        </div>
                    </div>

                    <!-- Kalkulator Mini -->
                    <div class="calc-box">
                        <div class="calc-input-row">
                            <label>Durasi Sewa (Hari)</label>
                            <input v-model.number="rentDuration" type="number" min="1" class="dur-input" />
                        </div>

                        <div class="spec-row">
                            <span class="spec-label">Tarif ({{ rentDuration }} hari)</span>
                            <span class="spec-val">{{ formatRupiah(subtotal) }}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Kebersihan &amp; Listrik</span>
                            <span class="spec-val">{{ formatRupiah(extraFee) }}</span>
                        </div>

                        <div class="total-row">
                            <span>Total Estimasi</span>
                            <span class="total-price">{{ formatRupiah(grandTotal) }}</span>
                        </div>

                        <button type="button" @click="submitBooking" class="btn-primary">
                            Booking Slot Tenant
                        </button>

                        <div v-if="bookingSuccess" class="booking-alert">
                            ✓ Pengajuan sewa <strong>{{ selectedBooth.name }}</strong> ({{ formatRupiah(grandTotal) }})
                            berhasil dikirim! Status: <em>Menunggu Konfirmasi Penyedia</em>.
                        </div>
                    </div>
                </div>

                <!-- Legenda -->
                <div class="card-box">
                    <h3 class="card-heading">Legenda Zona</h3>
                    <ul class="legend-list">
                        <li><span class="color-dot" style="background: #D9383A"></span> Gate In &amp; Out (Akses Utama)
                        </li>
                        <li><span class="color-dot" style="background: #FFC107"></span> Kuliner &amp; F&amp;B (F01–F20)
                        </li>
                        <li><span class="color-dot" style="background: #28A745"></span> UMKM &amp; Merch (M01–M24)</li>
                        <li><span class="color-dot" style="background: #8E44AD"></span> Sponsor &amp; Expo (S01–S10)
                        </li>
                    </ul>
                    <button type="button" @click="printLayout" class="btn-secondary">
                        Unduh / Cetak Layout
                    </button>
                </div>
            </aside>
        </div>
    </div>
</template>

<style scoped>
    .denah-container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 24px 20px;
    }

    .denah-topbar {
        background: #ffffff;
        border: 1px solid #D9E4F2;
        border-radius: 16px;
        padding: 14px 18px;
        margin-bottom: 20px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-shadow: 0 1px 3px rgba(11, 25, 60, 0.04);
    }

    .denah-topbar-left {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
    }

    .btn-back {
        padding: 7px 14px;
        border-radius: 9999px;
        background: #EFF4FA;
        color: #0B193C;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        transition: 0.2s;
    }

    .btn-back:hover {
        background: #25549A;
        color: #ffffff;
    }

    .pill-group {
        display: inline-flex;
        background: #EFF4FA;
        padding: 4px;
        border-radius: 9999px;
        gap: 4px;
    }

    .pill-btn {
        padding: 6px 16px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 600;
        color: #334155;
        border: none;
        background: transparent;
        cursor: pointer;
    }

    .pill-active {
        background: #25549A;
        color: #ffffff;
    }

    .topbar-hint {
        font-size: 12px;
        color: #475569;
        margin: 0;
    }

    /* GRID UTAMA 3 KOLOM PRESISI */
    .arena-grid {
        display: grid;
        grid-template-columns: 270px minmax(0, 1fr) 300px;
        gap: 20px;
        align-items: start;
    }

    @media (max-width: 1024px) {
        .arena-grid {
            grid-template-columns: 1fr;
        }
    }

    .side-col {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .card-box {
        background: #ffffff;
        border: 1px solid #D9E4F2;
        border-radius: 16px;
        padding: 18px;
        box-shadow: 0 1px 3px rgba(11, 25, 60, 0.04);
    }

    .card-heading {
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #0B193C;
        padding-bottom: 10px;
        margin: 0 0 12px 0;
        border-bottom: 1px solid #D9E4F2;
    }

    /* FILTER LIST */
    .filter-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .filter-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 13px;
        color: #334155;
        cursor: pointer;
    }

    .filter-label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 500;
    }

    .color-dot {
        width: 12px;
        height: 12px;
        border-radius: 3px;
        display: inline-block;
        flex-shrink: 0;
    }

    /* INFO LIST */
    .info-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .info-sub {
        font-size: 11px;
        color: #64748B;
        margin: 0;
    }

    .info-val {
        font-size: 13px;
        font-weight: 700;
        color: #0B193C;
        margin: 2px 0 0 0;
    }

    /* KOLOM TENGAH DENAH */
    .center-col {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .map-header {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
    }

    .badge-blue {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        color: #25549A;
        background: #EFF4FA;
        padding: 4px 12px;
        border-radius: 9999px;
    }

    .zoom-text {
        font-size: 12px;
        color: #64748B;
        font-weight: 600;
    }

    .map-tooltip {
        position: absolute;
        top: 52px;
        left: 18px;
        background: #0B193C;
        color: #ffffff;
        padding: 8px 14px;
        border-radius: 12px;
        font-size: 12px;
        z-index: 20;
        pointer-events: none;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .tooltip-title {
        font-weight: 700;
        margin: 0;
    }

    .tooltip-sub {
        font-size: 11px;
        color: #6EE7B7;
        margin: 2px 0 0 0;
    }

    .svg-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
        overflow: hidden;
        padding: 8px 0;
    }

    .arena-svg {
        width: 100%;
        max-width: 500px;
        height: auto;
        transition: transform 0.2s ease;
    }

    .svg-booth {
        cursor: pointer;
        transition: opacity 0.2s ease;
    }

    .svg-booth:hover {
        opacity: 0.85;
    }

    .map-footer {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 12px;
        margin-top: 8px;
        border-top: 1px solid #D9E4F2;
    }

    .map-note {
        font-size: 12px;
        color: #64748B;
    }

    .zoom-controls {
        display: inline-flex;
        align-items: center;
        background: #EFF4FA;
        padding: 3px;
        border-radius: 9999px;
        gap: 4px;
    }

    .zoom-btn {
        width: 26px;
        height: 26px;
        border-radius: 9999px;
        border: none;
        background: transparent;
        font-weight: 700;
        cursor: pointer;
    }

    .zoom-btn:hover {
        background: #ffffff;
    }

    .zoom-reset {
        border: none;
        background: transparent;
        font-size: 11px;
        font-weight: 700;
        padding: 0 8px;
        cursor: pointer;
    }

    /* KOLOM KANAN DETAIL & KALKULATOR */
    .status-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .status-avail {
        font-size: 12px;
        font-weight: 700;
        color: #059669;
    }

    .booth-title {
        font-size: 16px;
        font-weight: 800;
        color: #0B193C;
        margin: 10px 0 0 0;
    }

    .spec-box {
        margin-top: 12px;
        padding: 12px 0;
        border-top: 1px solid #D9E4F2;
        border-bottom: 1px solid #D9E4F2;
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    .spec-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        font-size: 12px;
    }

    .spec-label {
        color: #64748B;
    }

    .spec-val {
        font-weight: 600;
        color: #0B193C;
        text-align: right;
    }

    .text-green {
        color: #059669;
    }

    .calc-box {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .calc-input-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 600;
        color: #334155;
    }

    .dur-input {
        width: 64px;
        padding: 5px 8px;
        text-align: center;
        font-weight: 700;
        color: #0B193C;
        background: #EFF4FA;
        border: 1px solid #D9E4F2;
        border-radius: 8px;
    }

    .total-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        padding-top: 10px;
        border-top: 1px solid #D9E4F2;
        font-size: 13px;
        font-weight: 700;
        color: #0B193C;
    }

    .total-price {
        font-size: 18px;
        font-weight: 800;
        color: #25549A;
    }

    .btn-primary {
        width: 100%;
        padding: 11px 16px;
        border-radius: 9999px;
        border: none;
        background: #0B193C;
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        transition: 0.2s;
    }

    .btn-primary:hover {
        background: #25549A;
    }

    .btn-secondary {
        width: 100%;
        padding: 9px 14px;
        border-radius: 9999px;
        border: 1px solid #D9E4F2;
        background: #ffffff;
        color: #0B193C;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 12px;
    }

    .btn-secondary:hover {
        background: #EFF4FA;
    }

    .booking-alert {
        padding: 10px 12px;
        border-radius: 12px;
        background: #ECFDF5;
        border: 1px solid #A7F3D0;
        color: #065F46;
        font-size: 11px;
        line-height: 1.5;
    }

    .legend-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
        color: #334155;
    }

    .legend-list li {
        display: flex;
        align-items: center;
        gap: 8px;
    }
</style>