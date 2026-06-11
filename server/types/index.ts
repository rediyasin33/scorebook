export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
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
  studentId: string
  title: string
  score: number
  date: string
  issuedBy: string
}

export interface Score {
  id: string
  studentId: string
  subject: string
  score: number
  date: string
}
