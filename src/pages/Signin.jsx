import { useState } from "react";

function Signin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const data = { username, password };

    try {
      const res = await fetch("http://localhost:3000/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.token) {
        localStorage.setItem("token", result.token);
        alert("Login Successful");
      } else {
        alert(result.msg);
      }
    } catch (err) {
      alert("Server error");
      console.error(err);
    }
  }

  return (
    <>
      <style>{`
        .signin-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f2f4f8;
          font-family: "Segoe UI", sans-serif;
        }

        .signin-box {
          width: 100%;
          max-width: 430px;
          background: #ffffff;
          padding: 35px 30px;
          border-radius: 14px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
        }

        .signin-box h2 {
          text-align: center;
          margin-bottom: 10px;
          color: #661291ff;
        }

        .signin-box p {
          font-size: 14px;
          color: #555;
          text-align: center;
          margin-bottom: 25px;
          line-height: 1.6;
        }

        .signin-box input {
          width: 100%;
          padding: 12px 14px;
          margin-bottom: 16px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .signin-box input:focus {
          outline: none;
          border-color: #8b2dbbff;
        }

        .signin-box button {
          width: 100%;
          padding: 12px;
          background: #8b2dbbff;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          margin-top: 8px;
        }

        .signin-box button:hover {
          background: #6d129bff;
        }

        .signin-footer {
          margin-top: 18px;
          text-align: center;
          font-size: 14px;
          color: #555;
        }

        .signin-footer span {
          color: #8b2dbbff;
          font-weight: 500;
          cursor: pointer;
        }
      `}</style>

      <div className="signin-page">
        <div className="signin-box">
          <h2>Welcome Back</h2>

          <p>
            Sign in to manage your orders and continue your shopping experience
            with MyCart.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Sign In</button>
          </form>

          <div className="signin-footer">
            New to MyCart? <span>Create Account</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signin;
