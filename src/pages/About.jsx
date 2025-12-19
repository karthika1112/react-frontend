function About() {
  return (
    <>
      <style>{`
        .about-page {
          min-height: 100vh;
          background: #ffffff;
          padding: 70px 12%;
          font-family: "Segoe UI", sans-serif;
          color: #222;
        }

        .about-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .about-header h1 {
          font-size: 40px;
          margin-bottom: 10px;
        }

        .about-header span {
          color:#8b2dbbff;
        }

        .about-header p {
          font-size: 16px;
          color: #666;
          max-width: 650px;
          margin: auto;
        }

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-top: 50px;
        }

        .about-card {
          background: #f8f9fa;
          padding: 30px;
          border-radius: 14px;
          box-shadow: 0 8px 18px rgba(0,0,0,0.08);
          transition: transform 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-8px);
        }

        .about-card h3 {
          margin-bottom: 12px;
          color: #8b2dbbff;
        }

        .about-card p {
          font-size: 15px;
          line-height: 1.6;
          color: #555;
        }

        .about-footer {
          margin-top: 70px;
          padding: 30px;
          background: #8b2dbbff;
          border-radius: 16px;
          color: #fff;
          text-align: center;
        }

        .about-footer h2 {
          margin-bottom: 10px;
        }

        .about-footer p {
          font-size: 15px;
          opacity: 0.9;
        }
      `}</style>

      <div className="about-page">
        {/* Header */}
        <div className="about-header">
          <h1>About <span>MyCart</span></h1>
          <p>
            MyCart is a modern e-commerce platform designed to make online
            shopping fast, simple, and reliable for everyone.
          </p>
        </div>

        {/* Cards */}
        <div className="about-grid">
          <div className="about-card">
            <h3>Who We Are</h3>
            <p>
              MyCart is a student-built MERN stack project focused on delivering
              a smooth and user-friendly shopping experience.
            </p>
          </div>

          <div className="about-card">
            <h3>What We Offer</h3>
            <p>
              From electronics to daily essentials, MyCart provides carefully
              selected products at affordable prices.
            </p>
          </div>

          <div className="about-card">
            <h3>Why Choose Us</h3>
            <p>
              Secure login, simple navigation, fast loading pages, and a clean
              design make shopping easy and enjoyable.
            </p>
          </div>

          <div className="about-card">
            <h3>Technology</h3>
            <p>
              Built using MongoDB, Express, React, and Node.js to ensure
              scalability, security, and performance.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="about-footer">
          <h2>Our Mission</h2>
          <p>
            To create a reliable and easy-to-use online shopping platform while
            continuously improving through technology and user feedback.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
