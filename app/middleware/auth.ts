// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  const userCookie = useCookie<any>('smart_tenant_session')

  if (!userCookie.value) {
    return navigateTo('/login')
  }

  if (to.path === '/admin' && userCookie.value.role !== 'owner') {
    return navigateTo('/dashboard')
  }

  if (to.path === '/dashboard' && userCookie.value.role !== 'umkm') {
    return navigateTo('/admin')
  }
})