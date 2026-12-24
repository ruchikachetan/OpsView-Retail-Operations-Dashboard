import { useState, useEffect, lazy, Suspense } from 'react'
import KPICard from '../components/KPICard'
import { kpiData } from '../data/retailData'
const RevenueChart = lazy(() => import('../components/RevenueChart'))
const OrdersChart = lazy(() => import('../components/OrdersChart'))
const CategoryChart = lazy(() => import('../components/CategoryChart'))
import RecentOrders from '../components/RecentOrders'
import OperationalAlerts from '../components/OperationalAlerts'
import './Dashboard.css'
import '../components/PageHeading.css'

function Dashboard() {
  const [hasError, setHasError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const handleRetry = () => {
    setHasError(false)
    setIsLoading(true)
 
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  if (isLoading) {
    return (
      <div
        className="dashboard-loading"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
       <p>Loading dashboard...</p>
      </div>
    )
  }

  if (hasError) {
    return (
      <div className="dashboard-error" role="alert">
        <h3>Something went wrong!</h3>
        <p>Unable to load dashboard data. Please try again.</p>
        <button onClick={handleRetry}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <h2>Dashboard Overview</h2>
        <p>Here's what's happening with your retail business.</p>
      </div>

      <div className="kpi-grid">
        {kpiData.map((item) => (
          <KPICard key={item.title} item={item} />
        ))}
      </div>

      <div className="charts-grid">
  <Suspense fallback={<div className="dashboard-loading">Loading charts...</div>}>
    <RevenueChart />
    <OrdersChart />
    <CategoryChart />
  </Suspense>
</div>

      <div className="dashboard-bottom">
        <RecentOrders />
        <OperationalAlerts />
      </div>
    </div>
  )
}

export default Dashboard