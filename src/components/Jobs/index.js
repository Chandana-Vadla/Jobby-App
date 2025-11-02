import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import JobItem from '../JobItem'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const updatedEmpTypeList = employmentTypesList.map(eachItem => ({
  employmentTypeId: eachItem.employmentTypeId,
  checkStatus: false,
}))

class Jobs extends Component {
  state = {
    employmentTypeSelectedIds: updatedEmpTypeList,
    salaryRangeSelectedId: '',
    serachInput: '',
    jobsList: [],
    profileDetails: {},
    isProfileLoading: false,
    isJobsListLoading: false,
    fetchJobsListError: false,
    fetchProfileError: false,
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsList()
  }

  getJobsList = async () => {
    this.setState({isJobsListLoading: true})
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const {employmentTypeSelectedIds, salaryRangeSelectedId, serachInput} =
      this.state
    const employmentTypeIds = employmentTypeSelectedIds.filter(
      eachItem => eachItem.checkStatus,
    )
    const empTypeStr = employmentTypeIds.map(
      eachItem => eachItem.employmentTypeId,
    )
    console.log(`str is === ${empTypeStr}`)
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${empTypeStr}&minimum_package=${salaryRangeSelectedId}&search=${serachInput}`
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedList = data.jobs.map(eachJob =>
        this.updateJobObjKeys(eachJob),
      )
      this.setState({
        jobsList: updatedList,
        isJobsListLoading: false,
      })
    } else {
      this.setState({
        isJobsListLoading: false,
        fetchJobsListError: true,
      })
    }
  }

  updateJobObjKeys = eachJob => {
    const newObj = {
      companyLogoUrl: eachJob.company_logo_url,
      employmentType: eachJob.employment_type,
      id: eachJob.id,
      jobDescription: eachJob.job_description,
      location: eachJob.location,
      packagePerAnnum: eachJob.package_per_annum,
      rating: eachJob.rating,
      title: eachJob.title,
    }
    return newObj
  }

  getProfileDetails = async () => {
    this.setState({
      isProfileLoading: true,
    })
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedProfileDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({
        profileDetails: updatedProfileDetails,
        isProfileLoading: false,
      })
    } else {
      this.setState({
        isProfileLoading: false,
        fetchProfileError: true,
      })
    }
  }

  renderProfileDetails = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails
    return (
      <div className='profile-container'>
        <img src={profileImageUrl} alt='profile' className='profile-img' />
        <h1 className='name'>{name}</h1>
        <p className='shortBio'>{shortBio}</p>
      </div>
    )
  }

  renderJobItems = () => {
    const {jobsList} = this.state

    return (
      <ul className='job-items-container'>
        {jobsList.map(eachJob => (
          <JobItem jobDetails={eachJob} key={eachJob.id} />
        ))}
      </ul>
    )
  }

  renderNoJobsMsg = () => (
    <div className='no-jobs-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
        alt='no jobs'
        className='no-jobs-img'
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  renderJobsList = () => {
    const {jobsList} = this.state

    return jobsList.length === 0
      ? this.renderNoJobsMsg()
      : this.renderJobItems()
  }

  renderFailureMsg = () => (
    <div className='fetch-failure-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='failure-view-img'
      />
      <p>Oops! Something Went Wrong</p>
      <p>We cannot seem to find the page you are looking for</p>
      <button type='button' className='retry-button' onClick={this.getJobsList}>
        Retry
      </button>
    </div>
  )

  renderProfile = () => {
    const {isProfileLoading} = this.state
    return isProfileLoading ? this.renderLoader() : this.renderProfileDetails()
  }

  renderRetryProfileButton = (
    <div className='retry-button-container'>
      <button
        type='button'
        className='retry-button'
        onClick={this.getProfileDetails}
      >
        Retry
      </button>
    </div>
  )

  renderLoader = () => (
    <div className='loader-container' data-testid='loader'>
      <Loader type='ThreeDots' color='#ffffff' height='50' width='50' />
    </div>
  )

  onInputSearchChange = event => {
    this.setState(
      {
        serachInput: event.target.value,
      },
      this.getJobsList,
    )
  }

  onSalaryRangeChange = salaryRangeId => {
    this.setState(
      {
        salaryRangeSelectedId: salaryRangeId,
      },
      this.getJobsList,
    )
  }

  onEmpTypeChange = employmentTypeId => {
    this.setState(prevState => {
      const updatedETlist = prevState.employmentTypeSelectedIds.map(
        eachItem => {
          if (eachItem.employmentTypeId === employmentTypeId) {
            return {
              employmentTypeId: eachItem.employmentTypeId,
              checkStatus: !eachItem.checkStatus,
            }
          }
          return eachItem
        },
      )

      return {
        employmentTypeSelectedIds: updatedETlist,
      }
    }, this.getJobsList)
  }

  render() {
    const {fetchJobsListError, fetchProfileError, serachInput} = this.state

    return (
      <>
        <Header />
        <div className='jobs-container'>
          <div className='search-container'>
            <input
              type='search'
              className='search-bar'
              placeholder='Search'
              onChange={this.onInputSearchChange}
              value={serachInput}
            />
            <button
              type='button'
              data-testid='searchButton'
              className='search-btn'
            >
              <FaSearch className='search-icon' />
            </button>
          </div>
          <div>
            {fetchProfileError
              ? this.renderRetryProfileButton()
              : this.renderProfile()}
          </div>
          <hr />
          <div className='employment-types-container'>
            <ul className='employment-type-list'>
              {employmentTypesList.map(eachType => (
                <div
                  className='employee-type-container'
                  key={eachType.employmentTypeId}
                >
                  <input
                    id={`${eachType.employmentTypeId}`}
                    className='checkbox'
                    type='checkbox'
                    onChange={() =>
                      this.onEmpTypeChange(eachType.employmentTypeId)
                    }
                  />
                  <label
                    htmlFor={`${eachType.employmentTypeId}`}
                    className='option'
                  >
                    {eachType.label}
                  </label>
                </div>
              ))}
            </ul>
          </div>
          <hr />
          <div className='salary-range-container'>
            <p className='sub-heading'>Salary Range</p>
            <ul className='salary-range-list'>
              {salaryRangesList.map(eachRange => (
                <div
                  key={eachRange.salaryRangeId}
                  className='employee-type-container'
                >
                  <input
                    name='salaryRange'
                    id={`${eachRange.salaryRangeId}`}
                    className='checkbox'
                    type='radio'
                    onChange={() =>
                      this.onSalaryRangeChange(eachRange.salaryRangeId)
                    }
                  />
                  <label
                    htmlFor={`${eachRange.salaryRangeId}`}
                    className='option'
                  >
                    {eachRange.label}
                  </label>
                </div>
              ))}
            </ul>
          </div>

          <div>
            {fetchJobsListError
              ? this.renderFailureMsg()
              : this.renderJobsList()}
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
