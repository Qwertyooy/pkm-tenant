// server/api/login.post.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password, role } = body

  // Simulasi database user (nanti diganti query database)
  const users = [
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