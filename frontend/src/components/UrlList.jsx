import { useEffect, useState } from "react";
import apiBase from "../lib/apiBase";

export default function UrlList({ refreshKey }) {
  const [urls, setUrls] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUrls = async () => {
      try {
        const response = await fetch(`${apiBase}/api/urls`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Unable to load URLs");
        }
        setUrls(data);
      } catch (err) {
        setError(err.message);
      }
    };

    loadUrls();
  }, [refreshKey]);

  return (
    <section className="card">
      <h2>Saved URLs</h2>
      {error ? <p className="error">{error}</p> : null}
      <div className="table">
        {urls.map((url) => (
          <div className="row" key={url._id}>
            <div className="cell long">
              <strong>Long</strong>
              <span>{url.longUrl}</span>
            </div>
            <div className="cell">
              <strong>Short</strong>
              <a href={url.shortUrl} target="_blank" rel="noreferrer">
                {url.shortCode}
              </a>
            </div>
            <div className="cell">
              <strong>Clicks</strong>
              <span>{url.clicks}</span>
            </div>
            <div className="cell">
              <strong>Created</strong>
              <span>{new Date(url.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
