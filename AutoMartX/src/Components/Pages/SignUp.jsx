import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carImage from "/assets/signuo_car_png.png";
import fingerprintImage from "/assets/fingerp2.png";
import bgImage from "/assets/bg.jpg";

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSignUp = (e) => {
    e.preventDefault();

    const { fullName, email, phone, password, confirmPassword } = formData;

    if (!fullName || !email || !phone || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Normally you'd send formData to backend here.
    setMessage("Account created successfully! 🎉");
    setTimeout(() => navigate("/signin"), 2000); // redirect to signin
  };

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
      justifyContent: "center",
      marginTop: "15px",
    },
    button: {
      padding: "12px 24px",
      background: "#1e1e1e",
      color: "#ddd",
      border: "none",
      borderRadius: "30px",
      fontWeight: 600,
      fontSize: "15px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    divider: {
      textAlign: "center",
      margin: "25px 0 15px",
      color: "#666",
      fontSize: "13px",
    },
    fingerprint: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    fingerprintImg: {
      width: "40px",
      height: "40px",
      filter: "brightness(0.8) grayscale(1)",
      marginBottom: "6px",
    },
    fingerprintText: {
      fontSize: "13px",
      color: "#aaa",
    },
    message: {
      color: "#f87171",
      marginTop: "10px",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.body}>
      <h2 style={styles.h2}>Join Us at</h2>
      <h1 style={styles.brand}>AutoMartX<span>.</span></h1>

      <div style={styles.loginCard}>
        <img src={carImage} alt="Car" style={styles.carImg} />

        <form onSubmit={handleSignUp}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            required
            style={styles.input}
            value={formData.fullName}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            required
            style={styles.input}
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            style={styles.input}
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            style={styles.input}
            value={formData.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            required
            style={styles.input}
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.button}>
              Create Account
            </button>
          </div>
        </form>

        {message && <div style={styles.message}>{message}</div>}

        

        
      </div>
    </div>
  );
};

export default SignUp;
