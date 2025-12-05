import { useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import Login from "../components/Login";
import { toast } from "react-hot-toast";
import "./AuthPages.css";

const LoginPage = () => {
  const { login, user, error } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleLogin = async (email, password) => {
    try {
      const result = await login(email, password);

      if (result.success) {
        toast.success("Login Success");
        navigate("/");
      } else {
        toast.error(result.message || "Login Failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <Login onLogin={handleLogin} error={error} />
        <div className="auth-switch">
          <p>
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
