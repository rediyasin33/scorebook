import { useParams } from 'react-router-dom'
import { Award, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import './CertificateDetail.css'

export default function CertificateDetail() {
  const { id } = useParams()

  // Sample data
  const certificate = {
    id,
    title: 'Excellence in Mathematics',
    student: 'John Doe',
    date: '2024-06-11',
    score: 95,
    institution: 'Scorebook Academy',
    issuedBy: 'Dr. Jane Smith',
    description: 'This certificate is awarded to John Doe for exceptional performance and outstanding achievement in Mathematics.',
  }

  return (
    <div className="certificate-detail">
      <Link to="/roster" className="back-link">
        <ArrowLeft size={20} />
        Back
      </Link>

      <div className="certificate-container">
        <div className="certificate-frame">
          <div className="certificate-header">
            <Award size={48} />
            <h1>Certificate of Achievement</h1>
          </div>

          <div className="certificate-body">
            <p className="cert-label">This is to certify that</p>
            <h2 className="student-name">{certificate.student}</h2>

            <p className="cert-label">has successfully completed</p>
            <h3 className="cert-title">{certificate.title}</h3>

            <p className="cert-description">{certificate.description}</p>

            <div className="cert-details">
              <div className="detail-item">
                <span className="label">Institution:</span>
                <span className="value">{certificate.institution}</span>
              </div>
              <div className="detail-item">
                <span className="label">Score:</span>
                <span className="value">{certificate.score}%</span>
              </div>
              <div className="detail-item">
                <span className="label">Issued:</span>
                <span className="value">{new Date(certificate.date).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="signature-section">
              <div className="signature">
                <p className="signature-name">{certificate.issuedBy}</p>
                <p className="signature-title">Authorized Signatory</p>
              </div>
            </div>
          </div>

          <div className="certificate-footer">
            <p>Certificate ID: {certificate.id}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
