import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import { categoryData } from '../data/retailData'
import './ChartCard.css'

const COLORS = [
  '#6366F1',
  '#0D9488',
  '#D97706',
]

function CategoryChart() {
  return (
    <div className="chart-card">
      <h3>Sales by Category</h3>

      {categoryData.length === 0 ? (
        <div className="empty-state">
          <p>No category data available.</p>
          <span>Category sales will appear here when data is available.</span>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="sales"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default CategoryChart