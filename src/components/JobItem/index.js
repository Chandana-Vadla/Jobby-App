import {FaRegStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcase} from 'react-icons/bs'
import {Link} from 'react-router-dom'
// import {withRouter} from 'react-router-dom'

import './index.css'

const JobItem = props => {
  const {jobDetails} = props || {}

  // Prevent destructuring error if jobDetails is undefined
  if (!jobDetails) {
    return null
  }
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails

  return (
    <Link to={`jobs/${id}`} className="job-item-link">
      <li className="job-item-container">
        <div className="section-1">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-rating-container">
            <h1 className="title">{title}</h1>
            <div className="rating-container">
              <FaRegStar className="star" />
              <p>{rating}</p>
            </div>
          </div>
        </div>

        <div className="section-2">
          <div className="icon-text">
            <MdLocationOn className="icon" />
            <p className="text">{location}</p>
          </div>
          <div className="icon-text">
            <BsBriefcase className="icon" />
            <p className="text">{employmentType}</p>
          </div>

          <p className="package">{packagePerAnnum}</p>
        </div>
        <hr />
        <h1>Description</h1>
        <p className="jobDescription">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobItem
