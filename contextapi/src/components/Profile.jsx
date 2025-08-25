import React from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  const { user } = React.useContext(UserContext);
  if (!user) {
    return <div>Please log in to see your profile.</div>;
  }
  return <div>{user.userName}</div>;
};

export default Profile;
