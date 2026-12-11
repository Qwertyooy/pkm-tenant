// server/api/login.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password, role } = body

  // Simulasi database user (nanti diganti query database)
  const users = [
    {
      id: 1,
      role: 'umkm',
      email: 'cyan@dapurpkm.id',
      password: 'pkm2026',
      name: 'Syiantika Ibadurrohmah',
      businessName: 'Dapur Nusantara UMKM',
      nib: '1209260048192',
      phone: '0812-3456-7890',
    },
    {
      id: 2,
      role: 'owner',
      email: 'adminfiara@jatimexpo.id',
      password: 'fiara2026',
      name: 'Silviani Nur',
      businessName: 'Jatim Expo & Event Management',
      nib: '-',
      phone: '0811-9876-5432',
    },
  ]

  const foundUser = users.find(
    (u) => u.email.toLowerCase() === String(email).toLowerCase() && u.password === password && u.role === role
  )

  if (!foundUser) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Email, password, atau peran (role) tidak sesuai.',
    })
  }

  // Kembalikan data user tanpa password
  const { password: _, ...safeUser } = foundUser
  return {
    success: true,
    user: safeUser,
  }
})
