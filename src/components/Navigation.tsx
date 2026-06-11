import { Link } from 'react-router-dom'
import { Home, TrendingUp, Users, Award } from 'lucide-react'
import './Navigation.css'

export default function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-link">
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/rank" className="nav-link">
          <TrendingUp size={20} />
          <span>Rankings</span>
        </Link>
        <Link to="/roster" className="nav-link">
          <Users size={20} />
          <span>Roster</span>
        </Link>
        <Link to="/certificate/1" className="nav-link">
          <Award size={20} />
          <span>Certificates</span>
        </Link>
      </div>
    </nav>
  )
}
