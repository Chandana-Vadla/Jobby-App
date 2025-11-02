import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
  }

  onUsernameChange = event => {
    this.setState({
      username: event.target.value,
    })
  }

  onPasswordChange = event => {
    this.setState({
      password: event.target.value,
    })
  }

  getLoginToken = async () => {
    const {username, password} = this.state
    const loginCredentials = {
      username,
      password,
    }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(loginCredentials),
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken)
      const {history} = this.props
      history.replace('/')
    } else {
      const data = await response.json()

      this.setState({
        errorMsg: data.error_msg,
      })
    }
  }

  onLoginClick = event => {
    event.preventDefault()
    this.getLoginToken()
  }

  render() {
    const {username, password, errorMsg} = this.state
    if (Cookies.get('jwt_token') !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="bg-container">
        <form className="login-container" onSubmit={this.onLoginClick}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo-img"
          />
          <label htmlFor="username" className="input-field-label">
            USERNAME
          </label>
          <input
            id="username"
            type="text"
            className="input-field"
            placeholder="Username"
            value={username}
            onChange={this.onUsernameChange}
          />
          <label htmlFor="password" className="input-field-label">
            PASSWORD
          </label>
          <input
            id="password"
            type="password"
            className="input-field"
            placeholder="Password"
            onChange={this.onPasswordChange}
            value={password}
          />
          <p className="error-msg">{errorMsg}</p>
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    )
  }
}

export default Login
