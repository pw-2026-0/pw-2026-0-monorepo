export const getHomeRoute = (session) => {
  if (!session) {
    return '/login'
  }

  return session.role === 'admin' ? '/admin' : '/app'
}
