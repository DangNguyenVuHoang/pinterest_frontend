import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  checkSaved,
  getComments,
  getImageDetail,
  postComment,
  toggleSave,
} from "../api/image.api";

export default function ImageDetail() {
  const { id } = useParams();
  const imageId = Number(id);

  const [detail, setDetail] = useState(null);
  const [comments, setComments] = useState([]);
  const [saved, setSaved] = useState(false);

  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");

  const token = useMemo(() => localStorage.getItem("token"), []);

  async function loadAll() {
    try {
      setLoading(true);

      const [detailRes, commentRes] = await Promise.all([
        getImageDetail(imageId),
        getComments(imageId),
      ]);

      setDetail(detailRes.data.data);
      setComments(commentRes.data.data || []);

      // check saved chỉ khi có token
      if (localStorage.getItem("token")) {
        const savedRes = await checkSaved(imageId);
        setSaved(!!savedRes.data.data?.saved);
      } else {
        setSaved(false);
      }
    } catch (e) {
      console.error(e);
      alert("Không load được ImageDetail. Kiểm tra API /api/images/:id");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageId]);

  async function onToggleSave() {
    const t = localStorage.getItem("token");
    if (!t) {
      alert("Bạn cần login để Save ảnh.");
      return;
    }
    try {
      const res = await toggleSave(imageId);
      setSaved(!!res.data.data?.saved);
    } catch (e) {
      console.error(e);
      alert("Save/Unsave lỗi. Kiểm tra token hoặc API.");
    }
  }

  async function onSubmitComment(e) {
    e.preventDefault();

    const t = localStorage.getItem("token");
    if (!t) {
      alert("Bạn cần login để comment.");
      return;
    }

    const text = commentText.trim();
    if (!text) return;

    try {
      await postComment(imageId, { noi_dung: text });
      setCommentText("");

      // reload comments
      const commentRes = await getComments(imageId);
      setComments(commentRes.data.data || []);
    } catch (e) {
      console.error(e);
      alert("Post comment lỗi. Kiểm tra token hoặc API.");
    }
  }

  if (loading) return <div style={{ padding: 16 }}>Loading...</div>;

  if (!detail) {
    return (
      <div style={{ padding: 16 }}>
        <p>Không tìm thấy ảnh.</p>
        <Link to="/">← Back</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back to Home
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: 16,
          alignItems: "start",
        }}
      >
        {/* LEFT: IMAGE */}
        <div
          style={{
            border: "1px solid #eee",
            borderRadius: 16,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <img
            src={detail.duong_dan}
            alt={detail.ten_hinh}
            style={{ width: "100%", display: "block" }}
          />
        </div>

        {/* RIGHT: INFO + SAVE + COMMENTS */}
        <div
          style={{
            border: "1px solid #eee",
            borderRadius: 16,
            padding: 16,
            background: "#fff",
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 8 }}>{detail.ten_hinh}</h2>

          <div style={{ color: "#666", marginBottom: 12 }}>
            by <b>{detail.nguoi_dung?.ho_ten || "Unknown"}</b>
          </div>

          {detail.mo_ta ? (
            <div style={{ marginBottom: 12 }}>{detail.mo_ta}</div>
          ) : null}

          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <button
              onClick={onToggleSave}
              style={{
                padding: "10px 14px",
                borderRadius: 999,
                cursor: "pointer",
                border: "1px solid #ddd",
                fontWeight: 700,
              }}
            >
              {saved ? "Đã lưu" : "Save"}
            </button>

            {!token ? (
              <Link to="/login" style={{ textDecoration: "none" }}>
                <button style={{ padding: "10px 14px", borderRadius: 999, cursor: "pointer" }}>
                  Login để Save/Comment
                </button>
              </Link>
            ) : (
              <Link to="/profile" style={{ textDecoration: "none" }}>
                <button style={{ padding: "10px 14px", borderRadius: 999, cursor: "pointer" }}>
                  Profile
                </button>
              </Link>
            )}
          </div>

          <h3 style={{ margin: "10px 0" }}>Comments</h3>

          {/* ADD COMMENT */}
          <form onSubmit={onSubmitComment} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Viết bình luận..."
              style={{
                flex: 1,
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid #ddd",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}
            >
              Send
            </button>
          </form>

          {/* LIST COMMENTS */}
          {comments.length === 0 ? (
            <div style={{ color: "#666" }}>Chưa có bình luận.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {comments.map((c) => (
                <div
                  key={c.binh_luan_id}
                  style={{
                    border: "1px solid #f0f0f0",
                    borderRadius: 12,
                    padding: 10,
                  }}
                >
                  <div style={{ fontWeight: 700 }}>
                    {c.nguoi_dung?.ho_ten || "User"}
                  </div>
                  <div style={{ marginTop: 4 }}>{c.noi_dung}</div>
                  <div style={{ marginTop: 6, fontSize: 12, color: "#888" }}>
                    {c.ngay_binh_luan ? new Date(c.ngay_binh_luan).toLocaleString() : ""}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
