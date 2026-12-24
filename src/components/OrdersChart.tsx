import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { ordersData } from '../data/retailData'
import './ChartCard.css'

const STATUS_COLORS: Record<string, string> = {
  Completed: '#0D9488',
  Pending: '#D97706',
  Cancelled: '#E11D48',
  Processing: '#6366F1',
}

const orderStatusData = [
  {
    status: 'Completed',
    count: ordersData.filter((order) => order.status === 'Completed').length,
  },
  {
    status: 'Pending',
    count: ordersData.filter((order) => order.status === 'Pending').length,
  },
  {
    status: 'Cancelled',
    count: ordersData.filter((order) => order.status === 'Cancelled').length,
  },
  {
    status: 'Processing',
    count: ordersData.filter((order) => order.status === 'Processing').length,
  },
]

function OrdersChart() {
  return (
    <div className="chart-card">
      <h3>Orders by Status</h3>

      {ordersData.length === 0 ? (
        <div className="empty-state">
          <p>No order data available.</p>
          <span>
            Order statistics will appear here when orders are available.
          </span>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={orderStatusData}
            accessibilityLayer
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis allowDecimals={false} />
            <Tooltip />

            <Bar dataKey="count">
              {orderStatusData.map((entry) => (
                <Cell
                  key={entry.status}
                  fill={STATUS_COLORS[entry.status]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default OrdersChart
