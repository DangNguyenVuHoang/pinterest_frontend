import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const nav = useNavigate();
  const { token, user, logout } = useAuth();
  const [q, setQ] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const keyword = q.trim();
    if (!keyword) return;
    nav(`/search?q=${encodeURIComponent(keyword)}`);
  }

  function onLogout() {
    logout();
    alert("Đã logout");
    nav("/login", { replace: true });
  }

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "#fff",
        borderBottom: "1px solid #eee",
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 16px", fontFamily: "system-ui" }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              border: "1px solid #eee",
              fontWeight: 900,
              color: "#e60023",
            }}
          >
            P
          </div>
        </Link>

        <Link to="/" style={{ textDecoration: "none" }}>
          <button style={btnStyle}>Home</button>
        </Link>

        <Link to="/create" style={{ textDecoration: "none" }}>
          <button style={btnStyle}>Create</button>
        </Link>

        <Link to="/profile" style={{ textDecoration: "none" }}>
          <button style={btnStyle}>Profile</button>
        </Link>

        <form onSubmit={onSubmit} style={{ flex: 1 }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search..."
            style={{ width: "100%", padding: "10px 14px", borderRadius: 999, border: "1px solid #ddd", outline: "none" }}
          />
        </form>

        {token ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ fontSize: 13, color: "#555" }}>
              {user?.ho_ten ? `Hi, ${user.ho_ten}` : "Logged"}
            </div>
            <button onClick={onLogout} style={btnStyle}>Logout</button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button style={btnStyle}>Login</button>
            </Link>
            <Link to="/register" style={{ textDecoration: "none" }}>
              {/* <button style={btnStyle}>Register</button> */}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 12px",
  borderRadius: 999,
  cursor: "pointer",
  border: "1px solid #ddd",
  background: "#fff",
  fontWeight: 700,
};
