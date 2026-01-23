import { createId, getUsers, setUsers } from './storage'
import { hashPassword } from './crypto'

export const ensureSeedUsers = async () => {
  const existing = getUsers()
  if (existing.length > 0) {
    return existing
  }

  const [adminHash, userHash] = await Promise.all([
    hashPassword('Admin123!'),
    hashPassword('Jeff123!'),
  ])

  const now = new Date().toISOString()
  const users = [
    {
      id: createId('user'),
      name: 'Admin Demo',
      email: 'admin@demo.com',
      passwordHash: adminHash,
      role: 'admin',
      createdAt: now,
    },
    {
      id: createId('user'),
      name: 'Jeff Demo',
      email: 'jeff@demo.com',
      passwordHash: userHash,
      role: 'user',
      createdAt: now,
    },
  ]

  setUsers(users)
  return users
}
