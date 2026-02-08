import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";


export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [loading, setLoading] = useState(false);
  

  const { token: currentToken, login: authLogin, logout: authLogout } = useAuth();

  async function onSubmit(e) {
    e.preventDefault();
    const e1 = email.trim();
    const p1 = matKhau.trim();
    if (!e1 || !p1) {
      alert("Nhập email và mật khẩu.");
      return;
    }

    try {
      setLoading(true);
      const res = await login({ email: e1, mat_khau: p1 });

      const token = res.data?.data?.token;
      if (!token) {
        alert("Login không nhận được token.");
        return;
      }

      // update auth context so UI reacts immediately
      authLogin(token, res.data.data.user);

      alert("Login thành công ✅");
      nav("/", { replace: true });
    } catch (err) {
      console.error(err);
      const msg =
        err?.response?.data?.message ||
        "Login thất bại. Kiểm tra email/mật khẩu hoặc backend.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  }

  function onLogout() {
    authLogout();
    alert("Đã logout");
  }

  const hasToken = !!currentToken;

  return (
    <div style={{ padding: 16, fontFamily: "system-ui", maxWidth: 420, margin: "0 auto" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back
        </Link>
      </div>

      <h2 style={{ marginTop: 0 }}>Login</h2>

      {hasToken ? (
        <div
          style={{
            padding: 12,
            border: "1px solid #eee",
            borderRadius: 12,
            marginBottom: 12,
            background: "#fff",
          }}
        >
          <div style={{ marginBottom: 8 }}>Bạn đang đăng nhập.</div>
          <button
            onClick={onLogout}
            style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}
          >
            Logout
          </button>
        </div>
      ) : null}

      <form
        onSubmit={onSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          border: "1px solid #eee",
          padding: 16,
          borderRadius: 16,
          background: "#fff",
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Email</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Mật khẩu</span>
          <input
            type="password"
            value={matKhau}
            onChange={(e) => setMatKhau(e.target.value)}
            placeholder="password"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        <button
          disabled={loading}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: 700,
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div style={{ fontSize: 14 }}>
          Chưa có tài khoản? <Link to="/register">Register</Link>
        </div>
      </form>
    </div>
  );
}
