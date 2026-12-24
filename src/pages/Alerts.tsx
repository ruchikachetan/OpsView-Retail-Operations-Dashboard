import { useEffect, useState } from 'react'
import { alertsData } from '../data/retailData'
import type { Alert } from '../types'
import './Alerts.css'
import '../components/PageHeading.css'
import '../components/Filters.css'

function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>(() => {
    const savedAlerts = localStorage.getItem('opsview-alerts')

    if (savedAlerts) {
      try {
        return JSON.parse(savedAlerts) as Alert[]
      } catch {
        return alertsData
      }
    }

    return alertsData
  })

  const [severityFilter, setSeverityFilter] = useState('All')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    localStorage.setItem('opsview-alerts', JSON.stringify(alerts))
  }, [alerts])

  const markAsRead = (id: string) => {
    setAlerts((previousAlerts) =>
      previousAlerts.map((alert) =>
        alert.id === id ? { ...alert, isRead: true } : alert
      )
    )

    setSuccessMessage('Alert marked as read successfully!')
  }

  const markAllAsRead = () => {
    setAlerts((previousAlerts) =>
      previousAlerts.map((alert) => ({
        ...alert,
        isRead: true,
      }))
    )

    setSuccessMessage('All alerts marked as read!')
  }

  const resolveAlert = (id: string) => {
    setAlerts((previousAlerts) =>
      previousAlerts.map((alert) =>
        alert.id === id
          ? { ...alert, isResolved: true, isRead: true }
          : alert
      )
    )

    setSuccessMessage('Alert resolved successfully!')
  }

  const filteredAlerts = alerts.filter(
    (alert) =>
      severityFilter === 'All' ||
      alert.severity === severityFilter
  )

  const unreadCount = alerts.filter(
    (alert) => !alert.isRead
  ).length

  const resolvedCount = alerts.filter(
    (alert) => alert.isResolved
  ).length

  return (
    <div className="alerts-page">

      <div className="page-heading">
        <h2>Operational Alerts</h2>
        <p>Monitor important issues requiring attention.</p>
      </div>

      <div className="analytics-summary">

        <div className="summary-card">
          <h3>Total Alerts</h3>
          <h2>{alerts.length}</h2>
        </div>

        <div className="summary-card">
          <h3>Unread Alerts</h3>
          <h2>{unreadCount}</h2>
        </div>

        <div className="summary-card">
          <h3>Resolved Alerts</h3>
          <h2>{resolvedCount}</h2>
        </div>

      </div>

      <div className="filters">

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            aria-label="Mark all unread alerts as read"
          >
            Mark All as Read
          </button>
        )}

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          aria-label="Filter alerts by severity"
        >
          <option value="All">All Severities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      {successMessage && (
        <div className="success-message" role="status" aria-live="polite">
          {successMessage}
        </div>
      )}

      <div className="alerts-list">

        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert) => (
            <div
              className={`alert-item ${alert.isRead ? 'read' : 'unread'}`}
              key={alert.id}
            >

              <div>
                <p>{alert.message}</p>

                <span className={`alert-badge ${alert.severity.toLowerCase()}`}>
                  {alert.severity}
                </span>
              </div>

              <div className="alert-actions">

                {!alert.isRead && (
                  <button
                    onClick={() => markAsRead(alert.id)}
                    aria-label={`Mark alert as read: ${alert.message}`}
                  >
                    Mark as Read
                  </button>
                )}

                {!alert.isResolved ? (
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    aria-label={`Resolve alert: ${alert.message}`}
                  >
                    Resolve
                  </button>
                ) : (
                  <span className="resolved-label">
                    Resolved ✓
                  </span>
                )}

              </div>

            </div>
          ))
        ) : (
          <p>No alerts found for this severity.</p>
        )}

      </div>

    </div>
  )
}

export default Alerts
