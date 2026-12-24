import { useState } from 'react'

import RevenueChart from '../components/RevenueChart'
import CategoryChart from '../components/CategoryChart'

import {
  ordersData,
  categoryData,
  revenueData,
  kpiData,
} from '../data/retailData'

import './Analytics.css'
import '../components/PageHeading.css'

// Available month ranges
type MonthRange = 'All' | 'FirstHalf' | 'SecondHalf'

function Analytics() {
  const [selectedRange, setSelectedRange] =
    useState<MonthRange>('All')

  // Filter revenue based on selected month range
  const filteredRevenueData = revenueData.filter((item) => {
    if (selectedRange === 'FirstHalf') {
      return ['Jan', 'Feb', 'Mar'].includes(item.month)
    }

    if (selectedRange === 'SecondHalf') {
      return ['Apr', 'May', 'Jun'].includes(item.month)
    }

    return true
  })

  // Calculate completed orders
  const completedOrders = ordersData.filter(
    (order) => order.status === 'Completed'
  ).length

  // Calculate order completion rate
  const completionRate =
    ordersData.length > 0
      ? ((completedOrders / ordersData.length) * 100).toFixed(1)
      : '0'

  // Calculate total category sales
  const totalCategorySales = categoryData.reduce(
    (total, item) => total + item.sales,
    0
  )

  // Get total revenue from KPI data
  const totalRevenue = kpiData.find(
    (item) => item.title === 'Total Revenue'
  )?.value ?? '₹0'

  // Calculate revenue growth for selected period
  const firstMonthRevenue =
    filteredRevenueData[0]?.revenue ?? 0

  const lastMonthRevenue =
    filteredRevenueData[filteredRevenueData.length - 1]?.revenue ?? 0

  const monthlyRevenueGrowth =
    firstMonthRevenue > 0
      ? (
          ((lastMonthRevenue - firstMonthRevenue) /
            firstMonthRevenue) *
          100
        ).toFixed(1)
      : '0'

  return (
    <div className="analytics-page">

      {/* Page Heading */}
      <div className="page-heading">
        <h2>Business Analytics</h2>
        <p>Understand revenue trends and business performance.</p>
      </div>

      {/* Analytics Summary Cards */}
      <div className="analytics-summary">

        <div className="summary-card">
          <h3>Total Revenue</h3>
          <h2>{totalRevenue}</h2>
          <p>Overall business revenue</p>
        </div>

        <div className="summary-card">
          <h3>Order Completion Rate</h3>
          <h2>{completionRate}%</h2>
          <p>Based on sample orders</p>
        </div>

        <div className="summary-card">
          <h3>Total Category Sales</h3>
          <h2>₹{totalCategorySales.toLocaleString('en-IN')}</h2>
          <p>Across all product categories</p>
        </div>

        <div className="summary-card">
          <h3>Monthly Revenue Growth</h3>
          <h2>{monthlyRevenueGrowth}%</h2>
          <p>
            {selectedRange === 'All'
              ? 'January to June'
              : selectedRange === 'FirstHalf'
                ? 'January to March'
                : 'April to June'}
          </p>
        </div>

      </div>

      {/* Month Range Filter */}
      <div className="analytics-filter">
        <label htmlFor="monthRange">Select Revenue Period:</label>

        <select
          id="monthRange"
          value={selectedRange}
          onChange={(e) =>
            setSelectedRange(e.target.value as MonthRange)
          }
        >
          <option value="All">All Months</option>
          <option value="FirstHalf">January - March</option>
          <option value="SecondHalf">April - June</option>
        </select>
      </div>

      {/* Analytics Charts */}
      <div className="charts-grid">
        <RevenueChart data={filteredRevenueData} />
        <CategoryChart />
      </div>

    </div>
  )
}

export default Analytics