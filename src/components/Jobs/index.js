import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import JobItem from '../JobItem'
import './index.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const locationsList = [
  {locationId: '1', label: 'Hyderabad'},
  {locationId: '2', label: 'Bangalore'},
  {locationId: '3', label: 'Chennai'},
  {locationId: '4', label: 'Delhi'},
  {locationId: '5', label: 'Mumbai'},
]

const initialEmploymentSelected = employmentTypesList.map(each => ({
  employmentTypeId: each.employmentTypeId,
  checkStatus: false,
}))
const initialLocationSelected = locationsList.map(each => ({
  locationId: each.locationId,
  checkStatus: false,
}))

class Jobs extends Component {
  state = {
    employmentTypeSelectedIds: initialEmploymentSelected,
    locationSelectedIds: initialLocationSelected,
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
    // Tests expect profile GET on mount and jobs GET
    this.getProfileDetails()
    this.getJobsList()
  }

  updateJobObjKeys = eachJob => ({
    id: eachJob.id,
    title: eachJob.title,
    companyLogoUrl: eachJob.company_logo_url,
    rating: eachJob.rating,
    location: eachJob.location,
    employmentType: eachJob.employment_type,
    packagePerAnnum: eachJob.package_per_annum,
    jobDescription: eachJob.job_description,
  })

  getProfileDetails = async () => {
    this.setState({isProfileLoading: true, fetchProfileError: false})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }
    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const updatedProfile = {
          name: data.profile_details.name,
          profileImageUrl: data.profile_details.profile_image_url,
          shortBio: data.profile_details.short_bio,
        }
        this.setState({profileDetails: updatedProfile, isProfileLoading: false})
      } else {
        this.setState({isProfileLoading: false, fetchProfileError: true})
      }
    } catch (err) {
      this.setState({isProfileLoading: false, fetchProfileError: true})
    }
  }

  getJobsList = async () => {
    this.setState({isJobsListLoading: true, fetchJobsListError: false})
    const jwtToken = Cookies.get('jwt_token')
    const {
      employmentTypeSelectedIds,
      salaryRangeSelectedId,
      locationSelectedIds,
      serachInput,
    } = this.state

    const employmentTypes = employmentTypeSelectedIds
      .filter(e => e.checkStatus)
      .map(e => e.employmentTypeId)
      .join(',')

    const locations = locationSelectedIds
      .filter(l => l.checkStatus)
      .map(l => l.locationId)
      .join(',')

    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes}&minimum_package=${salaryRangeSelectedId}&location=${locations}&search=${serachInput}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    try {
      const response = await fetch(apiUrl, options)
      if (response.ok) {
        const data = await response.json()
        const updatedList = data.jobs.map(this.updateJobObjKeys)
        this.setState({jobsList: updatedList, isJobsListLoading: false})
      } else {
        this.setState({isJobsListLoading: false, fetchJobsListError: true})
      }
    } catch (err) {
      this.setState({isJobsListLoading: false, fetchJobsListError: true})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={50} width={50} />
    </div>
  )

  onInputSearchChange = event => {
    this.setState({serachInput: event.target.value})
  }

  // search button triggers a request (tests expect searchButton data-testid)
  onClickSearch = () => {
    this.getJobsList()
  }

  onEmpTypeChange = employmentTypeId => {
    this.setState(
      prevState => ({
        employmentTypeSelectedIds: prevState.employmentTypeSelectedIds.map(
          each =>
            each.employmentTypeId === employmentTypeId
              ? {...each, checkStatus: !each.checkStatus}
              : each,
        ),
      }),
      this.getJobsList,
    )
  }

  onSalaryRangeChange = salaryRangeId => {
    this.setState({salaryRangeSelectedId: salaryRangeId}, this.getJobsList)
  }

  onLocationChange = locationId => {
    this.setState(
      prevState => ({
        locationSelectedIds: prevState.locationSelectedIds.map(each =>
          each.locationId === locationId
            ? {...each, checkStatus: !each.checkStatus}
            : each,
        ),
      }),
      this.getJobsList,
    )
  }

  renderProfileDetails = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails
    return (
      <div className="profile-container">
        <img src={profileImageUrl} alt="profile" className="profile-img" />
        <h1 className="name">{name}</h1>
        <p className="shortBio">{shortBio}</p>
      </div>
    )
  }

  renderRetryProfileButton = () => (
    <div className="retry-button-container">
      <button
        type="button"
        className="retry-button"
        onClick={this.getProfileDetails}
      >
        Retry
      </button>
    </div>
  )

  renderFailureMsg = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-view-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" className="retry-button" onClick={this.getJobsList}>
        Retry
      </button>
    </div>
  )

  renderNoJobsMsg = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-img"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  renderJobItems = () => {
    const {jobsList} = this.state
    return (
      <ul className="job-items-container" data-testid="jobsList">
        {jobsList.map(eachJob => (
          <JobItem jobDetails={eachJob} key={eachJob.id} />
        ))}
      </ul>
    )
  }

  renderProfileSection = () => {
    const {isProfileLoading, fetchProfileError} = this.state
    if (isProfileLoading) {
      return this.renderLoader()
    }
    if (fetchProfileError) {
      return this.renderRetryProfileButton()
    }
    return this.renderProfileDetails()
  }

  renderJobsSection = () => {
    const {isJobsListLoading, fetchJobsListError} = this.state
    if (isJobsListLoading) {
      return this.renderLoader()
    }
    if (fetchJobsListError) {
      return this.renderFailureMsg()
    }
    return this.renderJobItems()
  }

  render() {
    const {
      serachInput,
      employmentTypeSelectedIds,
      salaryRangeSelectedId,
      locationSelectedIds,
    } = this.state

    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="filters-sidebar">
            <div className="search-container">
              <input
                type="search"
                className="search-bar"
                placeholder="Search"
                onChange={this.onInputSearchChange}
                value={serachInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-btn"
                onClick={this.onClickSearch}
              >
                <FaSearch className="search-icon" />
              </button>
            </div>

            {/* ✅ No nested ternary */}
            {this.renderProfileSection()}

            <hr />

            <p className="sub-heading">Type of Employment</p>
            <ul
              className="employment-type-list"
              data-testid="employmentTypesList"
            >
              {employmentTypesList.map(eachType => (
                <li
                  key={eachType.employmentTypeId}
                  className="employee-type-container"
                >
                  <input
                    id={eachType.employmentTypeId}
                    className="checkbox"
                    type="checkbox"
                    checked={
                      employmentTypeSelectedIds.find(
                        e => e.employmentTypeId === eachType.employmentTypeId,
                      )?.checkStatus || false
                    }
                    onChange={() =>
                      this.onEmpTypeChange(eachType.employmentTypeId)
                    }
                  />
                  <label htmlFor={eachType.employmentTypeId} className="option">
                    {eachType.label}
                  </label>
                </li>
              ))}
            </ul>

            <hr />

            <p className="sub-heading">Salary Range</p>
            <ul className="salary-range-list" data-testid="salaryRangesList">
              {salaryRangesList.map(eachRange => (
                <li
                  key={eachRange.salaryRangeId}
                  className="employee-type-container"
                >
                  <input
                    name="salaryRange"
                    id={eachRange.salaryRangeId}
                    className="checkbox"
                    type="radio"
                    checked={salaryRangeSelectedId === eachRange.salaryRangeId}
                    onChange={() =>
                      this.onSalaryRangeChange(eachRange.salaryRangeId)
                    }
                  />
                  <label htmlFor={eachRange.salaryRangeId} className="option">
                    {eachRange.label}
                  </label>
                </li>
              ))}
            </ul>

            <hr />

            <p className="sub-heading">Locations</p>
            <ul className="location-list" data-testid="locationList">
              {locationsList.map(eachLocation => (
                <li
                  key={eachLocation.locationId}
                  className="employee-type-container"
                >
                  <input
                    type="checkbox"
                    id={eachLocation.locationId}
                    checked={
                      locationSelectedIds.find(
                        e => e.locationId === eachLocation.locationId,
                      )?.checkStatus || false
                    }
                    onChange={() =>
                      this.onLocationChange(eachLocation.locationId)
                    }
                  />
                  <label htmlFor={eachLocation.locationId} className="option">
                    {eachLocation.label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="jobs-list-section">{this.renderJobsSection()}</div>
        </div>
      </>
    )
  }
}

export default Jobs
