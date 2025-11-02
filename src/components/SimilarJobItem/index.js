import {FaRegStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcase} from 'react-icons/bs'
import {Link} from 'react-router-dom'
// import {withRouter} from 'react-router-dom'

import './index.css'

const SimilarJobItem = props => {
  const {details} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = details

  return (
    <li className="job-item-container">
      <Link to={`jobs/${id}`}>
        <div>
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
            <MdLocationOn />
            <p className="location">{location}</p>
            <BsBriefcase />
            <p>{employmentType}</p>
          </div>
          <hr />
          <h1>Description</h1>
          <p className="jobDescription">{jobDescription}</p>
        </div>
      </Link>
    </li>
  )
}

export default SimilarJobItem
