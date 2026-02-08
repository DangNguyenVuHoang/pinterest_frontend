import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { searchImages } from "../api/image.api";

export default function Search() {
  const [params, setParams] = useSearchParams();
  const initQ = params.get("q") || "";

  const [q, setQ] = useState(initQ);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);

  async function runSearch(keyword) {
    const k = keyword.trim();
    if (!k) {
      setList([]);
      return;
    }
    try {
      setLoading(true);
      const res = await searchImages(k);
      setList(res.data.data || []);
    } catch (e) {
      console.error(e);
      alert("Search lỗi. Kiểm tra API /api/images/search?keyword=");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // auto search nếu URL có ?q=
    if (initQ.trim()) runSearch(initQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    setParams({ q });
    runSearch(q);
  }

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <div style={{ marginBottom: 12 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          ← Back to Home
        </Link>
      </div>

      <h2 style={{ marginTop: 0 }}>Search</h2>

      <form onSubmit={onSubmit} style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nhập keyword..."
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: 999,
            border: "1px solid #ddd",
            outline: "none",
          }}
        />
        <button style={{ padding: "10px 14px", borderRadius: 12, cursor: "pointer" }}>
          Search
        </button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : list.length === 0 ? (
        <p style={{ color: "#666" }}>Không có kết quả.</p>
      ) : (
        <div style={{ columnCount: 5, columnGap: 12 }}>
          {list.map((it) => (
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
                <img src={it.duong_dan} alt={it.ten_hinh} style={{ width: "100%", display: "block" }} />
                <div style={{ padding: 10 }}>
                  <div style={{ fontWeight: 800, color: "#111" }}>{it.ten_hinh}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
