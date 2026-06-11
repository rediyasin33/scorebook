import { Search, Download, Filter } from 'lucide-react'
import './Roster.css'

interface RosterItem {
  id: string
  name: string
  email: string
  grade: string
  score: number
  status: 'active' | 'inactive'
}

interface RosterProps {
  data?: RosterItem[]
}

const defaultData: RosterItem[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', grade: 'A', score: 95, status: 'active' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', grade: 'A', score: 92, status: 'active' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', grade: 'B', score: 88, status: 'active' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', grade: 'B', score: 85, status: 'active' },
  { id: '5', name: 'Eve Davis', email: 'eve@example.com', grade: 'C', score: 82, status: 'inactive' },
]

export default function Roster({ data = defaultData }: RosterProps) {
  return (
    <div className="roster-container">
      <div className="roster-header">
        <h2>Student Roster</h2>
        <div className="roster-actions">
          <button className="btn-secondary">
            <Search size={20} />
            Search
          </button>
          <button className="btn-secondary">
            <Filter size={20} />
            Filter
          </button>
          <button className="btn-primary">
            <Download size={20} />
            Export
          </button>
        </div>
      </div>

      <div className="roster-table-container">
        <table className="roster-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Grade</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="student-cell">
                    <div className="student-avatar">{item.name.charAt(0)}</div>
                    <span>{item.name}</span>
                  </div>
                </td>
                <td>{item.email}</td>
                <td>
                  <span className={`grade-badge grade-${item.grade.toLowerCase()}`}>{item.grade}</span>
                </td>
                <td>
                  <span className="score-text">{item.score}%</span>
                </td>
                <td>
                  <span className={`status-badge status-${item.status}`}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
