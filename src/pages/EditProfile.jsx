import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getMe, updateMe } from "../api/user.api";

export default function EditProfile() {
  const nav = useNavigate();

  const [hoTen, setHoTen] = useState("");
  const [tuoi, setTuoi] = useState("");
  const [avatar, setAvatar] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Bạn cần login để edit profile.");
        nav("/login", { replace: true });
        return;
      }

      setLoading(true);
      const res = await getMe();
      const me = res.data.data;

      setHoTen(me?.ho_ten || "");
      setTuoi(me?.tuoi ?? "");
      setAvatar(me?.anh_dai_dien || "");
    } catch (e) {
      console.error(e);
      alert("Không load được profile. Kiểm tra token hoặc API.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn cần login.");
      nav("/login", { replace: true });
      return;
    }

    const payload = {
      ho_ten: hoTen.trim() || undefined,
      tuoi: tuoi === "" ? undefined : Number(tuoi),
      anh_dai_dien: avatar.trim() || undefined,
    };

    try {
      setSaving(true);
      await updateMe(payload);
      alert("Update thành công ✅");
      nav("/profile", { replace: true });
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || "Update thất bại.";
      alert(msg);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div style={{ padding: 16 }}>Loading...</div>;

  return (
    <div style={{ padding: 16, fontFamily: "system-ui", maxWidth: 520, margin: "0 auto" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/profile" style={{ textDecoration: "none" }}>
          ← Back to Profile
        </Link>
      </div>

      <h2 style={{ marginTop: 0 }}>Edit Profile</h2>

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
          <span>Họ tên</span>
          <input
            value={hoTen}
            onChange={(e) => setHoTen(e.target.value)}
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Tuổi</span>
          <input
            value={tuoi}
            onChange={(e) => setTuoi(e.target.value)}
            placeholder="Ví dụ: 20"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span>Avatar URL</span>
          <input
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="https://picsum.photos/200"
            style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #ddd" }}
          />
        </label>

        {avatar.trim() ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
            <img
              src={avatar}
              alt="avatar-preview"
              style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover" }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
              }}
            />
            <div style={{ color: "#666", fontSize: 13 }}>Preview avatar</div>
          </div>
        ) : null}

        <button
          disabled={saving}
          style={{
            padding: "10px 12px",
            borderRadius: 12,
            cursor: saving ? "not-allowed" : "pointer",
            fontWeight: 700,
          }}
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}
