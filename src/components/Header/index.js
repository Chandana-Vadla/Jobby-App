import {AiFillHome} from 'react-icons/ai'
import {withRouter, Link} from 'react-router-dom'
import {FiLogOut, FiBriefcase} from 'react-icons/fi'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const logoutApp = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="header-container">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>

      <ul className="nav-options-mobile">
        <li>
          <Link to="/">
            <AiFillHome className="nav-icon" />
          </Link>
        </li>
        <li>
          <Link to="/jobs">
            <FiBriefcase className="nav-icon" />
          </Link>
        </li>
        <li>
          <button type="button" onClick={logoutApp}>
            <FiLogOut className="nav-icon" />
          </button>
        </li>
      </ul>

      <div className="nav-options-desktop">
        <ul className="nav-options-container">
          <li>
            <Link to="/">
              <p className="nav-option">Home</p>
            </Link>
          </li>
          <li>
            <Link to="/jobs">
              <p className="nav-option">Jobs</p>
            </Link>
          </li>
        </ul>
        <button onClick={logoutApp} className="logout-btn" type="button">
          Logout
        </button>
      </div>
    </div>
  )
}

export default withRouter(Header)
