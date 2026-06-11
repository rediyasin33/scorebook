import { Request, Response } from 'express'

interface Student {
  id: string
  name: string
  email: string
  grade: string
  score: number
  status: 'active' | 'inactive'
}

const students: Student[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', grade: 'A', score: 95, status: 'active' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', grade: 'A', score: 92, status: 'active' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', grade: 'B', score: 88, status: 'active' },
]

export const getAllStudents = (req: Request, res: Response) => {
  res.json(students)
}

export const getStudentById = (req: Request, res: Response) => {
  const student = students.find((s) => s.id === req.params.id)
  if (!student) {
    res.status(404).json({ error: 'Student not found' })
    return
  }
  res.json(student)
}

export const createStudent = (req: Request, res: Response) => {
  const newStudent: Student = {
    id: String(students.length + 1),
    ...req.body,
  }
  students.push(newStudent)
  res.status(201).json(newStudent)
}

export const updateStudent = (req: Request, res: Response) => {
  const index = students.findIndex((s) => s.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Student not found' })
    return
  }
  students[index] = { ...students[index], ...req.body }
  res.json(students[index])
}

export const deleteStudent = (req: Request, res: Response) => {
  const index = students.findIndex((s) => s.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Student not found' })
    return
  }
  const deleted = students.splice(index, 1)
  res.json(deleted[0])
}

export const getStudentCertificates = (req: Request, res: Response) => {
  const student = students.find((s) => s.id === req.params.id)
  if (!student) {
    res.status(404).json({ error: 'Student not found' })
    return
  }
  res.json({ studentId: req.params.id, certificates: [] })
}
