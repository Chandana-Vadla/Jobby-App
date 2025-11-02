import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsBriefcase} from 'react-icons/bs'
import {FaRegStar} from 'react-icons/fa'
import Loader from 'react-loader-spinner'

import {MdLocationOn} from 'react-icons/md'
import SimilarJobItem from '../SimilarJobItem'

import Header from '../Header'

import './index.css'

class JobItemDetails extends Component {
  state = {
    jobDetailsObj: {
      lifeAtCompany: {description: '', imageUrl: ''},
      skills: [],
      similarJobs: [],
    },
    isLoading: false,
    jobDetailsFetchError: true,
  }

  componentDidMount() {
    this.getJobDetails()
    this.renderJobDetails()
  }

  getJobDetails = async () => {
    this.setState({
      isLoading: true,
    })

    const authToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    }
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedDetails = {
        jobDetails: {
          companyLogoUrl: data.job_details
            ? data.job_details.company_logo_url
            : '',
          companyWebsiteUrl: data.job_details.company_website_url,
          employmentType: data.job_details.employment_type,
          jobDescription: data.job_details.job_description,
          skills: data.job_details.skills.map(eachSkill => ({
            imageUrl: eachSkill.image_url,
            name: eachSkill.name,
          })),
          lifeAtCompany: {
            description: data.job_details.life_at_company.description,
            imageUrl: data.job_details.life_at_company.image_url,
          },
          location: data.job_details.location,
          packagePerAnnum: data.job_details.package_per_annum,
          rating: data.job_details.rating,
        },
        similarJobs: data.similar_jobs.map(eachItem => ({
          companyLogoUrl: eachItem.company_logo_url,
          employmentType: eachItem.employment_type,
          id: eachItem.id,
          jobDescription: eachItem.job_description,
          location: eachItem.location,
          rating: eachItem.rating,
          title: eachItem.title,
        })),
      }

      this.setState({
        jobDetailsObj: updatedDetails,
        isLoading: false,
        jobDetailsFetchError: false,
      })
    } else {
      this.setState({
        isLoading: false,
        jobDetailsFetchError: true,
      })
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetails = () => {
    const {jobDetailsObj} = this.state
    const {jobDetails} = jobDetailsObj
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      id,
      jobDescription,
      skills,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
    } = jobDetails || {}

    const {description, imageUrl} = lifeAtCompany || {}
    return (
      <div className="bg-container">
        <div className="job-details-container">
          <div className="section-1">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div className="title-rating-container">
              <div className="rating-container">
                <FaRegStar className="star" />
                <p>{rating}</p>
              </div>
            </div>
          </div>
          <div className="section-2">
            <div>
              <MdLocationOn />
              <span className="location">{location}</span>
              <BsBriefcase />
              <span>{employmentType}</span>
            </div>
            <p className="package">{packagePerAnnum}</p>
          </div>
          <hr />
          <div className="description-title-container">
            <p>Description</p>
            <a href={companyWebsiteUrl}>Visit</a>
          </div>
          <p className="jobDescription">{jobDescription}</p>
          <p>Skills</p>
          <ul className="skills-list-container">
            {skills &&
              skills.map(eachSkill => (
                <li key={eachSkill.name} className="skill-container">
                  <img
                    src={eachSkill.imageUrl}
                    alt={eachSkill.name}
                    className="skill-image"
                  />
                  <p>{eachSkill.name}</p>
                </li>
              ))}
          </ul>
          <p className="sub-heading">Life at Company</p>
          <p className="">{description}</p>
          <img
            src={imageUrl}
            alt="life at company"
            className="LifeAtCompany-image"
          />
        </div>
        <h1 className="heading2">Similar Jobs</h1>
      </div>
    )
  }

  renderSimilarJobs = () => {
    const {jobDetailsObj} = this.state
    const {similarJobs} = jobDetailsObj
    const {
      companyLogoUrl,
      employmentType,
      id,
      jobDescription,
      location,
      rating,
      title,
    } = similarJobs
    return (
      <ul className="similar-job-container">
        {similarJobs.map(job => (
          <SimilarJobItem details={job} />
        ))}
      </ul>
    )
  }

  renderFailureView = () => (
    <div className="fetch-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-view-img"
      />
      <p>Oops! Something Went Wrong</p>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" className="retry-button" onClick={this.getJobsList}>
        Retry
      </button>
    </div>
  )

  failureView = () => <div className="failure-view-container" />

  render() {
    const {jobDetailsFetchError, jobDetailsObj} = this.state
    const {similarJobs} = jobDetailsObj

    return (
      <>
        <Header />

        {jobDetailsFetchError
          ? this.renderFailureView()
          : this.renderJobDetails()}
        <h1>Similar Jobs</h1>
        {similarJobs && this.renderSimilarJobs()}
      </>
    )
  }
}

export default JobItemDetails
