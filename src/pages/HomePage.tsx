import SchoolInfoHeader from '@/components/SchoolInfoHeader'
import CertificateCard from '@/components/CertificateCard'
import './HomePage.css'

const recentCertificates = [
  {
    id: '1',
    title: 'Excellence in Mathematics',
    student: 'John Doe',
    date: '2024-06-11',
    score: 95,
  },
  {
    id: '2',
    title: 'Outstanding Performance in Science',
    student: 'Jane Smith',
    date: '2024-06-10',
    score: 92,
  },
  {
    id: '3',
    title: 'Perfect Attendance Award',
    student: 'Mike Johnson',
    date: '2024-06-09',
    score: 100,
  },
  {
    id: '4',
    title: 'Academic Excellence',
    student: 'Sarah Williams',
    date: '2024-06-08',
    score: 98,
  },
]

export default function HomePage() {
  return (
    <div className="home-page">
      <SchoolInfoHeader
        title="Welcome to Scorebook"
        description="Manage and track student achievements, scores, and certifications"
        count={recentCertificates.length}
      />

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">156</div>
          <div className="stat-label">Active Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">42</div>
          <div className="stat-label">Certificates Issued</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">8.9</div>
          <div className="stat-label">Average Score</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">94%</div>
          <div className="stat-label">Pass Rate</div>
        </div>
      </section>

      <section className="recent-section">
        <h3>Recent Certificates</h3>
        <div className="certificates-grid">
          {recentCertificates.map((cert) => (
            <CertificateCard key={cert.id} {...cert} />
          ))}
        </div>
      </section>
    </div>
  )
}
