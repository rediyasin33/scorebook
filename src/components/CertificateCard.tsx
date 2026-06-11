import { Award } from 'lucide-react'
import './CertificateCard.css'

interface CertificateCardProps {
  id: string
  title: string
  student: string
  date: string
  score: number
}

export default function CertificateCard({ id, title, student, date, score }: CertificateCardProps) {
  return (
    <div className="certificate-card">
      <div className="certificate-icon">
        <Award size={32} />
      </div>
      <h3>{title}</h3>
      <p className="student-name">{student}</p>
      <p className="certificate-date">{new Date(date).toLocaleDateString()}</p>
      <div className="score-badge">{score}%</div>
    </div>
  )
}
