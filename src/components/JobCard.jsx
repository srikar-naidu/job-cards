const JobCard = ({ job }) => {
  return (
    <div className="card">

      <div className="top">
        <img src={job.logo} className="logo"/>
        <button className="save">Save</button>
      </div>

      <div className="company">
        <p>{job.company}</p>
        <span>{job.time}</span>
      </div>

      <h2>{job.title}</h2>

      <div className="tags">
        {job.tags.map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>

      <div className="bottom">
        <div>
          <h4>{job.salary}</h4>
          <p className="location">{job.location}</p>
        </div>

        <button className="apply">Apply now</button>
      </div>

    </div>
  )
}

export default JobCard
