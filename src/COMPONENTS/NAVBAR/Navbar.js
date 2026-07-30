import React from "react";
import { Menu } from "antd";
import './Navbar.css'
import logo from "../../IMAGES/LOGO/logo.svg"

const Navbar = () => {
  const items = [
    { label: "Home", key: "home" },
    { label: "About", key: "about" },
    { label: "Services", key: "services" },
    { label: "Contact", key: "contact" },
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#346ca1", // 🔥 CHANGE COLOR HERE
        padding: "0 20px",
      }}
    >
      {/* ✅ LOGO LEFT SIDE */}
      <div style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>
          <img src={logo} className="logo" alt="Logo" style={{ height: "60px" }} />
      </div>

      {/* ✅ MENU CENTER */}
      <Menu
        mode="horizontal"
        items={items}
        style={{
          flex: 1,
          justifyContent: "center",
          backgroundColor: "transparent", // important
          color: "white",
        }}
      />
    </div>
  );
};

export default Navbar;