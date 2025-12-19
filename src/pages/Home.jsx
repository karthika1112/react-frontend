import { useNavigate } from "react-router-dom";
//import shopImg from "../assets/react.svg"; // replace with real shopping image later

function Home() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/products");
  };

  return (
    <>
      <style>{`
        .home-wrapper {
          min-height: 100vh;
          background: #f5f7fb;
          font-family: "Segoe UI", sans-serif;
          padding: 60px 10%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .home-card {
          width: 100%;
          max-width: 1200px;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.12);
          display: flex;
          gap: 50px;
          padding: 50px;
        }

        .home-left {
          flex: 1;
        }

        .home-left h1 {
          font-size: 42px;
          color: #111;
          margin-bottom: 15px;
        }

        .home-left h1 span {
          color:#8b2dbbff;
        }

        .home-left .subtitle {
          font-size: 18px;
          color: #555;
          margin-bottom: 20px;
        }

        .home-left .description {
          font-size: 15px;
          line-height: 1.7;
          color: #666;
          margin-bottom: 30px;
        }

        .home-stats {
          display: flex;
          gap: 25px;
          margin-bottom: 35px;
        }

        .stat-box {
          background: #f1f4ff;
          padding: 15px 20px;
          border-radius: 12px;
          text-align: center;
          min-width: 110px;
        }

        .stat-box h3 {
          margin: 0;
          font-size: 22px;
          color: #8b2dbbff;
        }

        .stat-box p {
          margin: 5px 0 0;
          font-size: 13px;
          color: #555;
        }

        .home-btn {
          padding: 14px 36px;
          background: #8b2dbbff;
          color: #fff;
          border: none;
          border-radius: 30px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .home-btn:hover {
          background: #6f0ca1ff;
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        }

        .home-right {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .home-right img {
          width: 100%;
          max-width: 420px;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }

        @media (max-width: 900px) {
          .home-card {
            flex-direction: column;
            text-align: center;
          }

          .home-stats {
            justify-content: center;
          }

          .home-right {
            margin-top: 30px;
          }
        }
      `}</style>

      <div className="home-wrapper">
        <div className="home-card">
          <div className="home-left">
            <h1>
              Shop Smart with <span>MyCart</span>
            </h1>

            <p className="subtitle">
              Discover. Shop. Save — All in One Place.
            </p>

            <p className="description">
              MyCart is your trusted online shopping platform offering top-quality
              products at affordable prices. From electronics and fashion to daily
              essentials, we make shopping easy, secure, and fast.
            </p>

            <div className="home-stats">
              <div className="stat-box">
                <h3>1K+</h3>
                <p>Products</p>
              </div>
              <div className="stat-box">
                <h3>500+</h3>
                <p>Customers</p>
              </div>
              <div className="stat-box">
                <h3>24/7</h3>
                <p>Support</p>
              </div>
            </div>

            <button className="home-btn" onClick={handleExplore}>
              Explore Products
            </button>
          </div>

          <div className="home-right">
            <img src="https://static.vecteezy.com/system/resources/previews/043/355/301/original/shopping-logo-illustration-new-and-modern-shopping-logo-vector.jpg"alt="Online Shopping" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
