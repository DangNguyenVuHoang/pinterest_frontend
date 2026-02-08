import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createImage } from "../api/image.api";

export default function CreateImage() {
  const nav = useNavigate();

  const [tenHinh, setTenHinh] = useState("");
  const [duongDan, setDuongDan] = useState("");
  const [moTa, setMoTa] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn cần login để tạo ảnh.");
      nav("/login", { replace: true });
      return;
    }

    const t = tenHinh.trim();
    const d = duongDan.trim();
    const m = moTa.trim();

    if (!t || !d) {
      alert("Thiếu ten_hinh hoặc duong_dan.");
      return;
    }

    try {
      setLoading(true);
      const res = await createImage({
        ten_hinh: t,
        duong_dan: d,
        mo_ta: m || null,
      });

      const newId = res.data?.data?.hinh_id;
      alert("Tạo ảnh thành công ✅");

      if (newId) nav(`/images/${newId}`);
      else nav("/profile");
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Create thất bại.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 16, fontFamily: "system-ui", maxWidth: 520, margin: "0 auto" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back
        </Link>
      </div>

      <h2 style={{ marginTop: 0 }}>Create Images</h2>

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
          <span>Tên hình *</span>
          <input
            value={tenHinh}
            onChange={(e) => setTenHinh(e.target.value)}
            placeholder="Ví dụ: Cute dog"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Đường dẫn ảnh (URL) *</span>
          <input
            value={duongDan}
            onChange={(e) => setDuongDan(e.target.value)}
            placeholder="https://picsum.photos/600/900?random=99"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        {/* preview */}
        {duongDan.trim() ? (
          <div style={{ border: "1px solid #eee", borderRadius: 16, overflow: "hidden" }}>
            <img
              src={duongDan}
              alt="preview"
              style={{ width: "100%", display: "block" }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
              }}
            />
          </div>
        ) : null}

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Mô tả</span>
          <textarea
            value={moTa}
            onChange={(e) => setMoTa(e.target.value)}
            placeholder="Mô tả ngắn..."
            rows={3}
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
          {loading ? "Creating..." : "Create"}
        </button>

        <div style={{ fontSize: 13, color: "#666" }}>
          Gợi ý URL demo: <code>https://picsum.photos/600/900?random=1</code>
        </div>
      </form>
    </div>
  );
}
