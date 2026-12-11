<!-- pages/login.vue -->
<script setup lang="ts">
    import { ref } from 'vue'

    const { login } = useAuth()

    const role = ref < 'umkm' | 'owner' > ('umkm')
    const email = ref('')
    const password = ref('')
    const showPass = ref(false)
    const errorMsg = ref('')
    const loading = ref(false)

    const handleLogin = async () => {
        errorMsg.value = ''
        loading.value = true
        try {
            await login({
                email: email.value,
                password: password.value,
                role: role.value,
            })
        } catch (err: any) {
            errorMsg.value = err?.data?.statusMessage || 'Gagal masuk. Periksa kembali akun Anda.'
        } finally {
            loading.value = false
        }
    }

    const fillDemo = (selectedRole: 'umkm' | 'owner') => {
        role.value = selectedRole
        if (selectedRole === 'umkm') {
            email.value = 'sari@dapurnusantara.id'
            password.value = 'umkm2026'
        } else {
            email.value = 'admin@jatimexpo.id'
            password.value = 'owner2026'
        }
    }
</script>

<template>
    <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div class="w-full max-w-md bg-white rounded-3xl border border-[#D9E4F2] shadow-md p-7 sm:p-8">
            <div class="text-center mb-6">
                <span
                    class="inline-block text-[11px] font-bold uppercase tracking-wider text-[#25549A] bg-[#EFF4FA] px-3 py-1 rounded-full">
                    Portal Akun Smart Tenant
                </span>
                <h1 class="font-serif text-2xl font-bold text-[#0B193C] mt-3">
                    Masuk ke Dashboard
                </h1>
                <p class="text-xs text-slate-500 mt-1">
                    Kelola penyewaan stand UMKM atau pantau ketersediaan booth Anda.
                </p>
            </div>

            <div class="grid grid-cols-2 gap-2 p-1.5 bg-[#EFF4FA] rounded-full mb-5 text-xs font-bold">
                <button type="button" @click="role = 'umkm'" :class="[
            'py-2 rounded-full transition',
            role === 'umkm' ? 'bg-[#0B193C] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B193C]'
          ]">
                    Pelaku UMKM
                </button>
                <button type="button" @click="role = 'owner'" :class="[
            'py-2 rounded-full transition',
            role === 'owner' ? 'bg-[#0B193C] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B193C]'
          ]">
                    Pemilik Ruang / Admin
                </button>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-[#0B193C] mb-1.5">Alamat Email</label>
                    <input v-model="email" type="email" required placeholder="nama@usaha.id"
                        class="w-full px-4 py-2.5 rounded-xl border border-[#D9E4F2] text-sm text-slate-800 focus:outline-none focus:border-[#25549A]" />
                </div>

                <div>
                    <div class="flex items-center justify-between mb-1.5">
                        <label class="text-xs font-bold text-[#0B193C]">Password</label>
                        <button type="button" @click="showPass = !showPass"
                            class="text-xs font-semibold text-[#25549A] hover:underline">
                            {{ showPass ? 'Sembunyikan' : 'Tampilkan' }}
                        </button>
                    </div>
                    <input v-model="password" :type="showPass ? 'text' : 'password'" required
                        placeholder="Minimal 6 karakter"
                        class="w-full px-4 py-2.5 rounded-xl border border-[#D9E4F2] text-sm text-slate-800 focus:outline-none focus:border-[#25549A]" />
                </div>

                <p v-if="errorMsg" class="text-xs font-semibold text-red-600 bg-red-50 px-3 py-2 rounded-xl">
                    {{ errorMsg }}
                </p>

                <button type="submit" :disabled="loading"
                    class="w-full py-3 rounded-full bg-[#0B193C] hover:bg-[#25549A] disabled:opacity-60 text-white text-sm font-bold transition shadow-sm">
                    {{ loading ? 'Memeriksa Akun...' : `Masuk sebagai ${role === 'umkm' ? 'UMKM' : 'Pemilik Ruang'}` }}
                </button>
            </form>

            <div class="mt-6 pt-5 border-t border-[#D9E4F2]">
                <p class="text-[11px] text-center text-slate-500 mb-2.5">
                    Gunakan akun demo cepat:
                </p>
                <div class="grid grid-cols-2 gap-2 text-[11px] font-semibold">
                    <button type="button" @click="fillDemo('umkm')"
                        class="py-2 px-3 rounded-xl border border-[#D9E4F2] text-[#0B193C] hover:bg-[#EFF4FA] transition">
                        Isi Demo UMKM
                    </button>
                    <button type="button" @click="fillDemo('owner')"
                        class="py-2 px-3 rounded-xl border border-[#D9E4F2] text-[#25549A] hover:bg-[#EFF4FA] transition">
                        Isi Demo Pemilik
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>