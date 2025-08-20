import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Profile Page</h2>
      <p>Username: {user?.username}</p>
    </div>
  );
};

export default ProfilePage;
