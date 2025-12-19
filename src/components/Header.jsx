import React from "react";
import { Link } from "react-router-dom";
//import reactLogo from "../assets/react.svg";

function Header() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 40px",
        backgroundColor: "#8b2dbbff", // Darker professional background
        justifyContent: "space-between",
        boxShadow: "0 2px 5px rgba(0,0,0,0.3)", // subtle shadow
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src='https://tse2.mm.bing.net/th/id/OIP.LCn_PP3ay217FDy4beY8XgHaHa?w=196&h=196&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1://tse3.mm.bing.net/th/id/OIP.FPGuh0hePRDOAH9_gBKGcgHaHa?cb=ucfimg2&pid=ImgDet&ucfimg=1&w=187&h=187&c=7&dpr=1.3&o=7&rm=3' alt="logo" height={100} />
        <h1 style={{ color: "#fff", fontSize: "1.5rem", margin: 0 ,textAlign:'centre'}}>WatchNest – Your Watch, Your Style</h1>
      </div>

      {/* Navigation */}
      <nav style={{ display: "flex", gap: "25px" }}>
        {["Home", "About", "Products", "Signup", "Signin"].map((link) => (
          <Link
            key={link}
            to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: 500,
              padding: "8px 12px",
              borderRadius: "5px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#ff6600"; // hover color
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
            }}
          >
            {link}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Header;
