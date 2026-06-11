import { Request, Response } from 'express'

// In-memory database (replace with actual database)
interface Score {
  id: string
  studentId: string
  subject: string
  score: number
  date: string
}

const scores: Score[] = [
  { id: '1', studentId: '1', subject: 'Mathematics', score: 95, date: '2024-06-11' },
  { id: '2', studentId: '2', subject: 'Science', score: 92, date: '2024-06-10' },
  { id: '3', studentId: '3', subject: 'English', score: 88, date: '2024-06-09' },
]

export const getAllScores = (req: Request, res: Response) => {
  res.json(scores)
}

export const getScoreById = (req: Request, res: Response) => {
  const score = scores.find((s) => s.id === req.params.id)
  if (!score) {
    res.status(404).json({ error: 'Score not found' })
    return
  }
  res.json(score)
}

export const createScore = (req: Request, res: Response) => {
  const newScore: Score = {
    id: String(scores.length + 1),
    ...req.body,
  }
  scores.push(newScore)
  res.status(201).json(newScore)
}

export const updateScore = (req: Request, res: Response) => {
  const index = scores.findIndex((s) => s.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Score not found' })
    return
  }
  scores[index] = { ...scores[index], ...req.body }
  res.json(scores[index])
}

export const deleteScore = (req: Request, res: Response) => {
  const index = scores.findIndex((s) => s.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Score not found' })
    return
  }
  const deleted = scores.splice(index, 1)
  res.json(deleted[0])
}
