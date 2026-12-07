import { Link } from 'react-router-dom'
import logo from '../assets/argentBankLogo.webp'

function Header() {
  return (
    <header>
      <nav className="main-nav">

        {/* Bank logo and link to the homepage */}
        <Link className="main-nav-logo" to="/">
          <img
            className="main-nav-logo-image"
            src={logo}
            alt="Argent Bank Logo"
          />
          <span className="sr-only">Argent Bank</span>
        </Link>

        {/* User authentication link */}
        <div>
          <Link className="main-nav-item" to="/sign-in">
            <i className="fa fa-user-circle" aria-hidden="true"></i>
            {' '}Sign In
          </Link>
        </div>

      </nav>
    </header>
  )
}

export default Header
