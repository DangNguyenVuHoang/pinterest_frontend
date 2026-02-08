import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteImage } from "../api/image.api";
import { getMe, getMyCreatedImages, getMySavedImages } from "../api/user.api";


export default function Profile() {
  const nav = useNavigate();
  const [me, setMe] = useState(null);
  const [tab, setTab] = useState("created"); // "created" | "saved"
  const [created, setCreated] = useState([]);
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  const hasToken = useMemo(() => !!localStorage.getItem("token"), []);

  async function loadAll() {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        alert("Bạn cần login để xem Profile.");
        nav("/login", { replace: true });
        return;
      }

      const [meRes, createdRes, savedRes] = await Promise.all([
        getMe(),
        getMyCreatedImages(),
        getMySavedImages(),
      ]);

      setMe(meRes.data.data);
      setCreated(createdRes.data.data || []);
      setSaved(savedRes.data.data || []);
    } catch (e) {
      console.error(e);
      alert("Không load được Profile. Kiểm tra token hoặc API /users/me...");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onDelete(id) {
    if (!confirm("Xoá ảnh này?")) return;
    try {
      await deleteImage(id);
      alert("Deleted ✅");

      // reload created list
      const createdRes = await getMyCreatedImages();
      setCreated(createdRes.data.data || []);
    } catch (e) {
      console.error(e);
      const msg = e?.response?.data?.message || "Delete failed";
      alert(msg);
    }
  }

  function onLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Đã logout");
    nav("/login", { replace: true });
  }

  const list = tab === "created" ? created : saved;

  if (!hasToken) {
    return (
      <div style={{ padding: 16, fontFamily: "system-ui" }}>
        <p>Bạn chưa login.</p>
        <Link to="/login">Go Login</Link>
      </div>
    );
  }

  if (loading) return <div style={{ padding: 16 }}>Loading...</div>;

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back to Home
        </Link>
      </div>

      {/* Profile header */}
      <div
        style={{
          display: "flex",
          gap: 14,
          alignItems: "center",
          border: "1px solid #eee",
          borderRadius: 16,
          padding: 16,
          background: "#fff",
          marginBottom: 14,
        }}
      >
        <img
          src={me?.anh_dai_dien || "https://picsum.photos/120"}
          alt="avatar"
          style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover" }}
        />

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 800 }}>
            {me?.ho_ten || "User"}
          </div>
          <div style={{ color: "#666" }}>{me?.email}</div>
          <div style={{ color: "#666" }}>
            {me?.tuoi ? `Age: ${me.tuoi}` : "Age: -"}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <Link to="/create" style={{ textDecoration: "none" }}>
            <button style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
              Create Images
            </button>
          </Link>

          <Link to="/edit-profile" style={{ textDecoration: "none" }}>
            <button style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}>
              Edit
            </button>
          </Link>

          <button
            onClick={onLogout}
            style={{ padding: "10px 12px", borderRadius: 10, cursor: "pointer" }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <button
          onClick={() => setTab("created")}
          style={{
            padding: "10px 14px",
            borderRadius: 999,
            cursor: "pointer",
            border: "1px solid #ddd",
            fontWeight: 700,
            background: tab === "created" ? "#f3f3f3" : "#fff",
          }}
        >
          Đã tạo ({created.length})
        </button>

        <button
          onClick={() => setTab("saved")}
          style={{
            padding: "10px 14px",
            borderRadius: 999,
            cursor: "pointer",
            border: "1px solid #ddd",
            fontWeight: 700,
            background: tab === "saved" ? "#f3f3f3" : "#fff",
          }}
        >
          Đã lưu ({saved.length})
        </button>
      </div>

      {/* Grid */}
      {list.length === 0 ? (
        <div style={{ color: "#666" }}>Chưa có ảnh.</div>
      ) : (
        <div style={{ columnCount: 5, columnGap: 12 }}>
          {list.map((it) => {
            const img = it.duong_dan;
            const title = it.ten_hinh;
            const id = it.hinh_id;

            return (
              <div
                key={`${tab}-${id}`}
                style={{ breakInside: "avoid", marginBottom: 12 }}
              >
                <div
                  style={{
                    border: "1px solid #eee",
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "#fff",
                  }}
                >
                  <Link to={`/images/${id}`} style={{ textDecoration: "none" }}>
                    <img src={img} alt={title} style={{ width: "100%", display: "block" }} />
                  </Link>

                  <div style={{ padding: 10 }}>
                    <div style={{ fontWeight: 800, marginBottom: 6 }}>{title}</div>

                    {/* chỉ tab created mới có xoá */}
                    {tab === "created" ? (
                      <button
                        onClick={() => onDelete(id)}
                        style={{
                          padding: "8px 10px",
                          borderRadius: 10,
                          cursor: "pointer",
                          border: "1px solid #ddd",
                        }}
                      >
                        Delete
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
