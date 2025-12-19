import { useState } from "react";

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const data = { username, email, password };

    try {
      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      alert(result.msg);

      setUsername("");
      setEmail("");
      setPassword("");
    } catch (err) {
      alert("Server error");
      console.error(err);
    }
  }

  return (
    <>
      <style>{`
        .signup-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f2f4f8;
          font-family: "Segoe UI", sans-serif;
        }

        .signup-box {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          padding: 35px 30px;
          border-radius: 14px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
        }

        .signup-box h2 {
          text-align: center;
          margin-bottom: 25px;
          color: #8b2dbbff;
        }

        .signup-box input {
          width: 100%;
          padding: 12px 14px;
          margin-bottom: 16px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          transition: border-color 0.3s;
        }

        .signup-box input:focus {
          outline: none;
          border-color: #8b2dbbff;
        }

        .signup-box button {
          width: 100%;
          padding: 12px;
          background:#8b2dbbff;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
        }

        .signup-box button:hover {
          background: #6d129aff;
        }

        .signup-footer {
          margin-top: 18px;
          text-align: center;
          font-size: 14px;
          color: #555;
        }

        .signup-footer span {
          color: #8b2dbbff
          font-weight: 500;
          cursor: pointer;
        }
      `}</style>

      <div className="signup-page">
        <div className="signup-box">
          <h2>Create Your Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Sign Up</button>
          </form>

          <div className="signup-footer">
            Already have an account? <span>Login</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
