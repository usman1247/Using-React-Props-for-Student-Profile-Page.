
function Profile(props) {
  return (
    <div>
      <h2>My Profile</h2>
      <p>Name: {props.name}</p>
      <p>Education: {props.education}</p>
      <p>Skills: {props.skills}</p>
    </div>
  );
}

export default Profile;
