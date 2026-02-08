import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getImages } from "../api/image.api";

export default function Home() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  async function load() {
    try {
      setLoading(true);
      const res = await getImages();
      setImages(res.data.data || []);
    } catch (e) {
      console.error(e);
      alert("Không gọi được API /api/images. Kiểm tra backend đang chạy port 4000.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    if (!keyword) return images;
    return images.filter((it) => (it.ten_hinh || "").toLowerCase().includes(keyword));
  }, [images, q]);

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>Pinterest Feed</h2>

        {/* <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search (lọc nhanh theo tên hình)..."
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: 999,
            border: "1px solid #ddd",
            outline: "none",
          }}
        /> */}

        {/* <Link to="/login" style={{ textDecoration: "none" }}>
          <button style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
            Login
          </button>
        </Link> */}

        {/* <Link to="/create" style={{ textDecoration: "none" }}>
          <button style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
            Create
          </button>
        </Link> */}

        {/* <Link to="/profile" style={{ textDecoration: "none" }}>
          <button style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
            Profile
          </button>
        </Link> */}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p>Không có ảnh.</p>
      ) : (
        <div
          style={{
            columnCount: 5,
            columnGap: 12,
          }}
        >
          {filtered.map((it) => (
            <Link
              key={it.hinh_id}
              to={`/images/${it.hinh_id}`}
              style={{ breakInside: "avoid", display: "block", marginBottom: 12, textDecoration: "none" }}
            >
              <div
                style={{
                  border: "1px solid #eee",
                  borderRadius: 16,
                  overflow: "hidden",
                  background: "#fff",
                }}
              >
                <img
                  src={it.duong_dan}
                  alt={it.ten_hinh}
                  style={{ width: "100%", display: "block" }}
                />
                <div style={{ padding: 10 }}>
                  <div style={{ fontWeight: 700, marginBottom: 6, color: "#111" }}>
                    {it.ten_hinh}
                  </div>
                  <div style={{ fontSize: 12, color: "#666" }}>
                    by {it.nguoi_dung?.ho_ten || "Unknown"}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
