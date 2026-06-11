import './SchoolInfoHeader.css'

interface SchoolInfoHeaderProps {
  title: string
  description?: string
  count?: number
}

export default function SchoolInfoHeader({ title, description, count }: SchoolInfoHeaderProps) {
  return (
    <div className="school-info-header">
      <div className="info-content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {count !== undefined && (
        <div className="info-count">
          <span className="count-number">{count}</span>
          <span className="count-label">Total</span>
        </div>
      )}
    </div>
  )
}
