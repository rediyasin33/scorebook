import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import './NotFoundPage.css'

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <AlertCircle size={64} />
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/" className="back-home-link">
          Return to Home
        </Link>
      </div>
    </div>
  )
}
