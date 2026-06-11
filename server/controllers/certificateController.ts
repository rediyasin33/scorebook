import { Request, Response } from 'express'

interface Certificate {
  id: string
  studentId: string
  title: string
  score: number
  date: string
  issuedBy: string
}

const certificates: Certificate[] = [
  {
    id: '1',
    studentId: '1',
    title: 'Excellence in Mathematics',
    score: 95,
    date: '2024-06-11',
    issuedBy: 'Dr. Jane Smith',
  },
  {
    id: '2',
    studentId: '2',
    title: 'Outstanding Performance in Science',
    score: 92,
    date: '2024-06-10',
    issuedBy: 'Dr. John Doe',
  },
]

export const getAllCertificates = (req: Request, res: Response) => {
  res.json(certificates)
}

export const getCertificateById = (req: Request, res: Response) => {
  const certificate = certificates.find((c) => c.id === req.params.id)
  if (!certificate) {
    res.status(404).json({ error: 'Certificate not found' })
    return
  }
  res.json(certificate)
}

export const createCertificate = (req: Request, res: Response) => {
  const newCertificate: Certificate = {
    id: String(certificates.length + 1),
    ...req.body,
  }
  certificates.push(newCertificate)
  res.status(201).json(newCertificate)
}

export const updateCertificate = (req: Request, res: Response) => {
  const index = certificates.findIndex((c) => c.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Certificate not found' })
    return
  }
  certificates[index] = { ...certificates[index], ...req.body }
  res.json(certificates[index])
}

export const deleteCertificate = (req: Request, res: Response) => {
  const index = certificates.findIndex((c) => c.id === req.params.id)
  if (index === -1) {
    res.status(404).json({ error: 'Certificate not found' })
    return
  }
  const deleted = certificates.splice(index, 1)
  res.json(deleted[0])
}
