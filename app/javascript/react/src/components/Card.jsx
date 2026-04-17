import * as React from 'react'

const Card = ({ title, shortInfo, status, onClick }) => {
  const handleMoreInfoClick = (e) => {
    e.preventDefault();
    onClick();
  };

  const handleStatuses = (status) => {
    if (status === 'draft') {
      return <span className="badge bg-dark" style={{width: '4rem', marginLeft: '1rem'}}>{status}</span>
    } else if (status === 'actual') {
      return <span className="badge bg-success" style={{width: '4rem', marginLeft: '1rem'}}>{status}</span>
    } else if (status === 'archived') {
      return <span className="badge bg-warning" style={{width: '4rem', marginLeft: '1rem'}}>{status}</span>
    } else {
      return null
    }
  }

  return (
    <div className="card mt-3">
      <div className="card-body rounded-0">
        <div className="d-flex align-items-center mb-3">
          <h5 className="card-title mb-0">{title}</h5>
          {handleStatuses(status)}
        </div>
        <p className="card-text">{shortInfo}</p>
        <button onClick={handleMoreInfoClick} className="btn btn-primary">
          More info
        </button>
      </div>
    </div>
  )
}

export default Card
