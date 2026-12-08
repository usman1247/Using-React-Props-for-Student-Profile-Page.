function StudentCard(props) {
  return (
    <div className="student-card">
      <h3>{props.name}</h3>
      <p>Education: {props.education}</p>
      <p>Skills: {props.skills}</p>
    </div>
  );
}

export default StudentCard;