export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated } = useUser()

  // Public routes - exact matches and prefix matches
  const publicRoutes = ['/login', '/register', '/']
  const publicPrefixes = ['/auth/']

  const isPublic = publicRoutes.includes(to.path) ||
    publicPrefixes.some(prefix => to.path.startsWith(prefix))

  if (isPublic) {
    // If already logged in and trying to access login/register, redirect to dashboard
    if (isAuthenticated.value && (to.path === '/login' || to.path === '/register')) {
      return navigateTo('/dashboard')
    }
    return
  }

  // Protected routes
  if (!isAuthenticated.value) {
    return navigateTo('/login')
  }
})
