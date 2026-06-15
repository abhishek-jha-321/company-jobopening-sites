import "./JobCard.css";

const JobCard = (props) => {
    
    
  return (
    <div className="card">
      <img
        src={props.companyLogo}
        alt="Company Logo"
        className="companyLogo"
      />

      <h2 className="companyName">{props.company}</h2>

      <p className="role">{props.role}</p>

      <p className="salary">{props.salary}</p>

      <button className="apply-btn">
        Apply Now
      </button>
    </div>
  );
};

export default JobCard;