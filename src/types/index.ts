export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'teacher' | 'student'
}

export interface Student {
  id: string
  name: string
  email: string
  grade: string
  score: number
  status: 'active' | 'inactive'
}

export interface Certificate {
  id: string
  title: string
  student: string
  date: string
  score: number
  institution?: string
  issuedBy?: string
}

export interface Rank {
  rank: number
  name: string
  score: number
  subject: string
}
