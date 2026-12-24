import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { revenueData } from '../data/retailData'
import './ChartCard.css'

interface RevenueItem {
  month: string
  revenue: number
}

interface RevenueChartProps {
  data?: RevenueItem[]
}

const REVENUE_DOT = {
  fill: '#6366F1',
  r: 4,
}

const REVENUE_ACTIVE_DOT = {
  r: 7,
}

function RevenueChart({ data = revenueData }: RevenueChartProps) {
  return (
    <div className="chart-card">
      <h3>Revenue Overview</h3>

      {data.length === 0 ? (
        <div className="empty-state">
          <p>No revenue data available.</p>
          <span>
            Revenue trends will appear here when data is available.
          </span>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            accessibilityLayer
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value) => [
                `₹${Number(value).toLocaleString('en-IN')}`,
                'Revenue',
              ]}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366F1"
              strokeWidth={3}
              dot={REVENUE_DOT}
              activeDot={REVENUE_ACTIVE_DOT}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default RevenueChart