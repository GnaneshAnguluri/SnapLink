import { useState } from "react";
import apiBase from "../lib/apiBase";

export default function ShortenForm({ onCreated }) {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const response = await fetch(`${apiBase}/api/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          longUrl,
          customCode: customCode.trim() || undefined,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to shorten URL");
      }

      setShortUrl(data.shortUrl);
      setLongUrl("");
      setCustomCode("");
      onCreated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(shortUrl);
  };

  return (
    <section className="card">
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="longUrl">Long URL</label>
        <input
          id="longUrl"
          type="url"
          value={longUrl}
          onChange={(event) => setLongUrl(event.target.value)}
          placeholder="https://example.com/some/very/long/link"
        />
        <label htmlFor="customCode">Custom code, optional</label>
        <input
          id="customCode"
          type="text"
          value={customCode}
          onChange={(event) => setCustomCode(event.target.value)}
          placeholder="my-brand-link"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Shortening..." : "Shorten URL"}
        </button>
      </form>

      {error ? <p className="error">{error}</p> : null}

      {shortUrl ? (
        <div className="result">
          <span>{shortUrl}</span>
          <button type="button" className="secondary" onClick={copyToClipboard}>
            Copy
          </button>
        </div>
      ) : null}
    </section>
  );
}
