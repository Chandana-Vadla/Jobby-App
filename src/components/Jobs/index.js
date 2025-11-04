import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'
import JobItem from '../JobItem'
import Header from '../Header'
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

const locationList = [
  {locationId: 'HYDERABAD', label: 'Hyderabad'},
  {locationId: 'BANGALORE', label: 'Bangalore'},
  {locationId: 'CHENNAI', label: 'Chennai'},
  {locationId: 'DELHI', label: 'Delhi'},
  {locationId: 'MUMBAI', label: 'Mumbai'},
]

class Jobs extends Component {
  state = {
    jobsList: [],
    employmentTypeSelectedIds: [],
    salaryRangeSelectedId: '',
    locationSelectedIds: [],
    searchInput: '',
    isLoading: true,
    apiStatus: 'INITIAL',
  }

  componentDidMount() {
    this.getJobs()
  }

  getJobs = async () => {
    this.setState({isLoading: true})
    const {
      employmentTypeSelectedIds,
      salaryRangeSelectedId,
      locationSelectedIds,
      searchInput,
    } = this.state

    const employmentTypes = employmentTypeSelectedIds
      .map(e => e.employmentTypeId)
      .join(',')
    const locations = locationSelectedIds.map(l => l.locationId).join(',')
    const jwtToken = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes}&minimum_package=${salaryRangeSelectedId}&search=${searchInput}&location=${locations}`
    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        companyLogoUrl: each.company_logo_url,
        rating: each.rating,
        location: each.location,
        employmentType: each.employment_type,
        packagePerAnnum: each.package_per_annum,
        jobDescription: each.job_description,
      }))
      this.setState({jobsList: updatedData, isLoading: false})
    } else {
      this.setState({isLoading: false})
    }
  }

  onEmpTypeChange = employmentTypeId => {
    this.setState(prevState => {
      const exists = prevState.employmentTypeSelectedIds.find(
        e => e.employmentTypeId === employmentTypeId,
      )
      if (exists) {
        return {
          employmentTypeSelectedIds: prevState.employmentTypeSelectedIds.filter(
            e => e.employmentTypeId !== employmentTypeId,
          ),
        }
      }
      return {
        employmentTypeSelectedIds: [
          ...prevState.employmentTypeSelectedIds,
          {employmentTypeId, checkStatus: true},
        ],
      }
    }, this.getJobs)
  }

  onSalaryRangeChange = salaryRangeId => {
    this.setState({salaryRangeSelectedId: salaryRangeId}, this.getJobs)
  }

  onLocationChange = locationId => {
    this.setState(prevState => {
      const exists = prevState.locationSelectedIds.find(
        l => l.locationId === locationId,
      )
      if (exists) {
        return {
          locationSelectedIds: prevState.locationSelectedIds.filter(
            l => l.locationId !== locationId,
          ),
        }
      }
      return {
        locationSelectedIds: [
          ...prevState.locationSelectedIds,
          {locationId, checkStatus: true},
        ],
      }
    }, this.getJobs)
  }

  onSearchInputChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onSearch = () => {
    this.getJobs()
  }

  renderEmploymentTypeFilters = () => (
    <>
      <h1 className="sub-heading">Type of Employment</h1>
      <ul className="employment-type-list">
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
                this.state.employmentTypeSelectedIds.find(
                  e => e.employmentTypeId === eachType.employmentTypeId,
                )?.checkStatus
              }
              onChange={() => this.onEmpTypeChange(eachType.employmentTypeId)}
            />
            <label htmlFor={eachType.employmentTypeId} className="option">
              {eachType.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  renderSalaryFilters = () => (
    <>
      <h1 className="sub-heading">Salary Range</h1>
      <ul className="salary-range-list">
        {salaryRangesList.map(eachRange => (
          <li key={eachRange.salaryRangeId} className="salary-range-container">
            <input
              name="salaryRange"
              id={eachRange.salaryRangeId}
              className="checkbox"
              type="radio"
              checked={
                this.state.salaryRangeSelectedId === eachRange.salaryRangeId
              }
              onChange={() => this.onSalaryRangeChange(eachRange.salaryRangeId)}
            />
            <label htmlFor={eachRange.salaryRangeId} className="option">
              {eachRange.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  renderLocationFilters = () => (
    <>
      <h1 className="sub-heading">Locations</h1>
      <ul className="location-list">
        {locationList.map(eachLocation => (
          <li key={eachLocation.locationId} className="location-list-container">
            <input
              name="location"
              id={eachLocation.locationId}
              className="checkbox"
              type="checkbox"
              checked={
                this.state.locationSelectedIds.find(
                  l => l.locationId === eachLocation.locationId,
                )?.checkStatus
              }
              onChange={() => this.onLocationChange(eachLocation.locationId)}
            />
            <label htmlFor={eachLocation.locationId} className="option">
              {eachLocation.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  render() {
    const {jobsList, searchInput, isLoading} = this.state

    return (
      <>
        <Header />
        <div className="jobs-page-container">
          {/* Sticky Sidebar */}
          <div className="filters-section">
            <div className="search-container">
              <input
                type="search"
                className="search-bar"
                placeholder="Search"
                value={searchInput}
                onChange={this.onSearchInputChange}
              />
              <button className="search-btn" onClick={this.onSearch}>
                <BsSearch />
              </button>
            </div>

            {this.renderEmploymentTypeFilters()}
            <hr />
            {this.renderSalaryFilters()}
            <hr />
            {this.renderLocationFilters()}
          </div>

          {/* Jobs List Section */}
          <div className="jobs-section">
            {isLoading ? (
              <p className="loading-text">Loading...</p>
            ) : jobsList.length === 0 ? (
              <div className="no-jobs-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
                  alt="no jobs"
                  className="no-jobs-img"
                />
                <p>No Jobs Found</p>
              </div>
            ) : (
              <ul className="job-items-container">
                {jobsList.map(job => (
                  <JobItem key={job.id} jobDetails={job} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
