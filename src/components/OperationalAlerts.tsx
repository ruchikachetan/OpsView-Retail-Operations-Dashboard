
import { alertsData } from '../data/retailData'
import './OperationalAlerts.css'

function OperationalAlerts() {
  return (
    <section className="alerts-card" aria-labelledby="operational-alerts-heading">
      <h3 id="operational-alerts-heading">Operational Alerts</h3>

      <div className="alerts-list" aria-label="Current operational alerts">
        {alertsData.length > 0 ? (
          alertsData.map((alert) => (
            <div className="alert-item" key={alert.id}>
              <div>
                <p>{alert.message}</p>
                <small>{alert.severity} Priority</small>
              </div>

              <span
                className={`alert-badge ${alert.severity.toLowerCase()}`}
                aria-label={`${alert.severity} priority`}
              >
                {alert.severity}
              </span>
            </div>
          ))
        ) : (
          <p role="status">No operational alerts available.</p>
        )}
      </div>
    </section>
  )
}

export default OperationalAlerts