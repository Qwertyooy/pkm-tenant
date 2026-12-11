// composables/useAuth.ts
export interface UserSession {
  id: number
  role: 'umkm' | 'owner'
  email: string
  name: string
  businessName: string
  nib: string
  phone: string
}

const DEMO_USERS: (UserSession & { password: string })[] = [
  {
    id: 1,
    role: 'umkm',
    email: 'sari@dapurnusantara.id',
    password: 'umkm2026',
    name: 'Sari Rahmawati',
    businessName: 'Dapur Nusantara UMKM',
    nib: '1209260048192',
    phone: '0812-3456-7890',
  },
  {
    id: 2,
    role: 'owner',
    email: 'admin@jatimexpo.id',
    password: 'owner2026',
    name: 'Budi Santoso',
    businessName: 'Jatim Expo & Event Management',
    nib: '-',
    phone: '0811-9876-5432',
  },
]

export const useAuth = () => {
  const user = useCookie<UserSession | null>('smart_tenant_session', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 7, // Berlaku 7 hari
    path: '/',
  })

  const isLoggedIn = computed(() => !!user.value)

  const login = async (payload: { email: string; password: string; role: 'umkm' | 'owner' }) => {
    const cleanEmail = payload.email.trim().toLowerCase()
    const cleanPass = payload.password.trim()

    let authenticatedUser: UserSession | null = null

    try {
      // Coba autentikasi via server API terlebih dahulu
      const res = await $fetch<{ success: boolean; user: UserSession }>('/api/login', {
        method: 'POST',
        body: { email: cleanEmail, password: cleanPass, role: payload.role },
      })
      if (res?.success) {
        authenticatedUser = res.user
      }
    } catch (err: any) {
      // Fallback ke akun demo lokal jika endpoint server belum terbaca
      if (err?.statusCode === 404 || !err?.statusCode) {
        const found = DEMO_USERS.find(
          (u) => u.email === cleanEmail && u.password === cleanPass && u.role === payload.role
        )
        if (found) {
          const { password: _, ...safeUser } = found
          authenticatedUser = safeUser
        }
      } else {
        throw err
      }
    }

    if (!authenticatedUser) {
      throw {
        data: {
          statusMessage: 'Email, password, atau peran (UMKM / Pemilik) tidak sesuai.',
        },
      }
    }

    // Simpan sesi ke cookie
    user.value = authenticatedUser

    // Arahkan langsung ke halaman dashboard sesuai role
    const targetPath = authenticatedUser.role === 'owner' ? '/admin' : '/dashboard'
    if (import.meta.client) {
      window.location.assign(targetPath)
    } else {
      await navigateTo(targetPath, { replace: true })
    }
  }

  const logout = async () => {
    user.value = null
    if (import.meta.client) {
      window.location.assign('/login')
    } else {
      await navigateTo('/login', { replace: true })
    }
  }

  return {
    user,
    isLoggedIn,
    login,
    logout,
  }
}