import logo from '../assets/argentBankLogo.webp'
import { logout } from '../redux/authSlice'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import logoEditing from '../assets/argentBankLogoEditing.svg'

function Header({ isEditing, setIsEditing }) {
  // Retrieve authentication status and user information
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Sign out the user and clear the stored authentication token
  function handleLogout() {
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')

    setIsEditing(false)
    dispatch(logout())
    navigate('/', { replace: true })
  }

  return (
    <header>
      <nav className="main-nav">

        {/* Bank logo and link to the homepage */}
        <Link
          className="main-nav-logo"
          to="/"
          onClick={() => setIsEditing(false)}
        >
          <img
            className="main-nav-logo-image"
            src={isEditing ? logoEditing : logo}
            alt="Argent Bank Logo"
          />
          <span className="sr-only">Argent Bank</span>
        </Link>

        {/* User authentication links */}
        <div>
          {isAuthenticated ? (
            isEditing ? (
              <div className="editing-nav">

                <span>{user.userName}</span>

                <Link
                  to="/profile"
                  onClick={() => setIsEditing(false)}
                  aria-label="User profile"
                >
                  <i className="fa fa-user-circle" aria-hidden="true"></i>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  aria-label="Edit user information"
                >
                  <i className="fa fa-cog" aria-hidden="true"></i>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                >
                  <i className="fa fa-power-off" aria-hidden="true"></i>
                </button>

              </div>
            ) : (
              <>
                <Link className="main-nav-item" to="/profile">
                  <i className="fa fa-user-circle" aria-hidden="true"></i>
                  {' '}{user.userName}
                </Link>

                <button
                  type="button"
                  className="main-nav-item"
                  onClick={handleLogout}
                >
                  <i className="fa fa-sign-out" aria-hidden="true"></i>
                  {' '}Sign Out
                </button>
              </>
            )
          ) : (
            <Link className="main-nav-item" to="/sign-in">
              <i className="fa fa-user-circle" aria-hidden="true"></i>
              {' '}Sign In
            </Link>
          )}
        </div>

      </nav>
    </header>
  )
}

export default Header