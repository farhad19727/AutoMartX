import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carImage from "/assets/signuo_car_png.png";
import bgImage from "/assets/bg.jpg";

const SignIn = () => {
  const navigate = useNavigate();

  // Dummy user for example purpose
  const existingUser = {
    email: "user@example.com",
    password: "123456",
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const styles = {
    body: {
      background: "#000",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      color: "#fff",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 20px",
      fontFamily: "'Poppins', sans-serif",
    },
    h2: {
      fontWeight: 300,
      color: "#aaa",
      fontSize: "1.3rem",
    },
    brand: {
      fontSize: "3rem",
      fontWeight: 600,
      color: "#f0f0f0",
      marginBottom: "40px",
    },
    loginCard: {
      background: "rgba(15, 15, 15, 0.7)",
      border: "1px solid rgba(80, 80, 80, 0.4)",
      borderRadius: "20px",
      padding: "40px 30px",
      width: "420px",
      backdropFilter: "blur(12px)",
      boxShadow: "0 0 40px rgba(255, 255, 255, 0.03)",
    },
    carImg: {
      width: "100%",
      borderRadius: "12px",
      objectFit: "cover",
      marginBottom: "25px",
    },
    input: {
      width: "100%",
      padding: "14px",
      margin: "12px 0",
      border: "none",
      borderRadius: "30px",
      background: "#1c1c1c",
      color: "#eee",
      fontSize: "15px",
      outline: "none",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      marginTop: "15px",
    },
    button: {
      flex: 1,
      padding: "12px",
      background: "#1e1e1e",
      color: "#ddd",
      border: "none",
      borderRadius: "30px",
      fontWeight: 600,
      fontSize: "15px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    message: {
      color: "#f87171",
      marginTop: "10px",
      fontSize: "14px",
    },
  };

  const handleSignIn = (e) => {
    e.preventDefault();

    if (
      email.toLowerCase() === existingUser.email &&
      password === existingUser.password
    ) {
      setMessage("Sign In successful! 🎉");
      // Redirect to dashboard or homepage in a real app
    } else {
      setMessage("Account does not exist. Please sign up first.");
    }
  };

  const handleSignUpRedirect = () => {
    navigate("/signup");
  };

  const handleForgotPassword = () => {
    alert("Forgot Password? Please contact support or use the password reset link.");
    // Optionally: navigate("/forgot-password");
  };

  return (
    <div style={styles.body}>
      <h2 style={styles.h2}>Hi, Welcome to</h2>
      <h1 style={styles.brand}>
        AutoMartX<span>.</span>
      </h1>

      <div style={styles.loginCard}>
        <img src={carImage} alt="Car" style={styles.carImg} />

        <form onSubmit={handleSignIn}>
          <input
            type="email"
            placeholder="Email address"
            required
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Forgot Password */}
          <div style={{ textAlign: "right", marginTop: "-8px", marginBottom: "8px" }}>
            <button
              type="button"
              onClick={handleForgotPassword}
              style={{
                background: "none",
                border: "none",
                color: "#888",
                fontSize: "13px",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Forgot Password?
            </button>
          </div>

          <div style={styles.buttonGroup}>
            <button type="button" onClick={handleSignUpRedirect} style={styles.button}>
              Sign Up
            </button>
            <button type="submit" style={styles.button}>
              Sign In
            </button>
          </div>
        </form>

        {message && <div style={styles.message}>{message}</div>}
      </div>
    </div>
  );
};

export default SignIn;
