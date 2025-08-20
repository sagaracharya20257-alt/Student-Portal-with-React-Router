import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <nav
        style={{
          display: "flex",
          gap: "20px",
          padding: "10px",
          background: "#eee",
        }}
      >
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/dashboard/students">Students</Link>
        <button onClick={logout}>Logout</button>
      </nav>

      <h2 style={{ textAlign: "center" }}>Welcome, {user?.username}</h2>
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
