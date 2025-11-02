import {Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'

const Home = props => {
  const findJobs = () => {
    const {history} = props
    history.push('/jobs')
  }

  return (
    <div>
      <Header />
      <div className="content">
        <h1 className="heading">Find The Job That Fits Your Life</h1>
        <p className="description">
          Millions of people are searching for jobs, salary information, company
          reviews. Find the job that fits your abilities and potential.
        </p>

        <button onClick={findJobs} className="btn" type="button">
          Find Jobs
        </button>
      </div>
    </div>
  )
}

export default Home
