import './Header.css'

function Header() {
  return (
    <header className="header">
      <div>
        <h1>Retail Operations Dashboard</h1>
        <p>Monitor your retail business performance</p>
      </div>

      <div className="header-profile">
        <span>Admin</span>
      </div>
    </header>
  )
}

export default Header