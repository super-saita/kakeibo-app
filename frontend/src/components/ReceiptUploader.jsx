import { useState } from "react";

// レシート画像をバックエンドに送信し、Claude APIによる解析結果を受け取るコンポーネント
export default function ReceiptUploader({ onAnalyzed }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setError(null);
  }

  async function handleUpload() {
    if (!file) return;
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("receipt", file);

      const response = await fetch("/api/analyze-receipt", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "レシートの解析に失敗しました。");
      }

      const receipt = await response.json();
      onAnalyzed(receipt);
      setFile(null);
      setPreviewUrl(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card">
      <h2>レシートを読み込む</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={loading} />

      {previewUrl && (
        <div className="preview">
          <img src={previewUrl} alt="レシートプレビュー" />
        </div>
      )}

      <button onClick={handleUpload} disabled={!file || loading}>
        {loading ? "解析中..." : "解析する"}
      </button>

      {error && <p className="error">{error}</p>}
    </section>
  );
}
