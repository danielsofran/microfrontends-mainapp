
export interface User {
  id?: number
  firstName: string
  lastName: string
  email: string
  password: string
  role: "user" | "admin"
  createdAt?: string
  updatedAt?: string
}

export const defaultUser: User = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  role: 'user',
}