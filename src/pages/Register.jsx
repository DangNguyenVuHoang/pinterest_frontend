import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth.api";

export default function Register() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [hoTen, setHoTen] = useState("");
  const [tuoi, setTuoi] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !matKhau.trim() || !hoTen.trim()) {
      alert("Nhập email, mật khẩu, họ tên.");
      return;
    }

    try {
      setLoading(true);
      await register({
        email: email.trim(),
        mat_khau: matKhau.trim(),
        ho_ten: hoTen.trim(),
        tuoi: tuoi ? Number(tuoi) : null,
      });

      alert("Đăng ký thành công ✅ Mời login.");
      nav("/login", { replace: true });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Register thất bại.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 16, fontFamily: "system-ui", maxWidth: 420, margin: "0 auto" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back
        </Link>
      </div>

      <h2 style={{ marginTop: 0 }}>Register</h2>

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
        <input
          value={hoTen}
          onChange={(e) => setHoTen(e.target.value)}
          placeholder="Họ tên"
          style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
        />
        <input
          type="password"
          value={matKhau}
          onChange={(e) => setMatKhau(e.target.value)}
          placeholder="Mật khẩu"
          style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
        />
        <input
          value={tuoi}
          onChange={(e) => setTuoi(e.target.value)}
          placeholder="Tuổi (optional)"
          style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
        />

        <button
          disabled={loading}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: 700,
          }}
        >
          {loading ? "Creating..." : "Create account"}
        </button>

        <div style={{ fontSize: 14 }}>
          Đã có tài khoản? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
