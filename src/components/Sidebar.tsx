import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>

      {/* Sidebar Header */}
      <div className="sidebar-header">
        {!isCollapsed && <h2>OpsView</h2>}

        <button
          className="sidebar-toggle"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Navigation */}
      <nav id="sidebar-navigation" aria-label="Main navigation">

        <NavLink to="/" title="Dashboard">
          <span className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="8" height="8" rx="1" />
              <rect x="13" y="3" width="8" height="5" rx="1" />
              <rect x="13" y="10" width="8" height="11" rx="1" />
              <rect x="3" y="13" width="8" height="8" rx="1" />
            </svg>
          </span>
          <span className="nav-label">Dashboard</span>
        </NavLink>

        <NavLink to="/orders" title="Orders">
          <span className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2h12l3 5v13H3V7l3-5z" />
              <path d="M3 7h18M9 12h6" />
            </svg>
          </span>
          <span className="nav-label">Orders</span>
        </NavLink>

        <NavLink to="/inventory" title="Inventory">
          <span className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 2 9 5-9 5-9-5 9-5z" />
              <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
            </svg>
          </span>
          <span className="nav-label">Inventory</span>
        </NavLink>

        <NavLink to="/analytics" title="Analytics">
          <span className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" />
              <path d="m7 14 4-4 4 3 6-7" />
            </svg>
          </span>
          <span className="nav-label">Analytics</span>
        </NavLink>

        <NavLink to="/alerts" title="Alerts">
          <span className="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>
          </span>
          <span className="nav-label">Alerts</span>
        </NavLink>

      </nav>
    </aside>
  )
}

export default Sidebar