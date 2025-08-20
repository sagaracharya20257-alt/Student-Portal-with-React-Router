import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Student Portal</h1>
      <button onClick={() => navigate("/login")}>Login</button>
    </div>
  );
};

export default LandingPage;
