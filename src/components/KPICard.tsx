
import type { KPI } from '../types'
import './KPICard.css'

interface KPICardProps {
  item: KPI
}

function KPICard({ item }: KPICardProps) {
  return (
    <div
      className="kpi-card"
      aria-label={`${item.title}: ${item.value}`}
    >
      <h3>{item.title}</h3>

      <p className="kpi-value">{item.value}</p>

      <p className={item.trend === 'up' ? 'trend-up' : 'trend-down'}>
        {item.change} from last month
      </p>
    </div>
  )
}

export default KPICard
