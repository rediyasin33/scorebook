import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import './Rank.css'

interface RankItem {
  rank: number
  name: string
  score: number
  subject: string
}

interface RankProps {
  data?: RankItem[]
}

const defaultData: RankItem[] = [
  { rank: 1, name: 'Alice Johnson', score: 95, subject: 'Mathematics' },
  { rank: 2, name: 'Bob Smith', score: 92, subject: 'Science' },
  { rank: 3, name: 'Charlie Brown', score: 88, subject: 'English' },
  { rank: 4, name: 'Diana Prince', score: 85, subject: 'History' },
  { rank: 5, name: 'Eve Davis', score: 82, subject: 'Math' },
]

const chartData = [
  { name: 'Alice', score: 95 },
  { name: 'Bob', score: 92 },
  { name: 'Charlie', score: 88 },
  { name: 'Diana', score: 85 },
  { name: 'Eve', score: 82 },
]

export default function Rank({ data = defaultData }: RankProps) {
  return (
    <div className="rank-container">
      <div className="rank-header">
        <h2>Top Rankings</h2>
        <p>View the top performers</p>
      </div>

      <div className="rank-content">
        <div className="rank-list">
          {data.map((item) => (
            <div key={item.rank} className="rank-item">
              <div className="rank-position">
                <span className="rank-number">{item.rank}</span>
                <span className="rank-medal">
                  {item.rank === 1 ? '🥇' : item.rank === 2 ? '🥈' : item.rank === 3 ? '🥉' : ''}
                </span>
              </div>
              <div className="rank-info">
                <h4>{item.name}</h4>
                <p>{item.subject}</p>
              </div>
              <div className="rank-score">{item.score}%</div>
            </div>
          ))}
        </div>

        <div className="rank-charts">
          <div className="chart">
            <h3>Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#667eea" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart">
            <h3>Performance Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="score"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  <Cell fill="#667eea" />
                  <Cell fill="#764ba2" />
                  <Cell fill="#f093fb" />
                  <Cell fill="#4facfe" />
                  <Cell fill="#00f2fe" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
