import { useState } from "react";
import ShortenForm from "./components/ShortenForm";
import UrlList from "./components/UrlList";

export default function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreated = () => setRefreshKey((value) => value + 1);

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">SnapLink</p>
        <h1>Shorten links fast, track clicks, and share cleaner URLs.</h1>
        <p className="subhead">A simple MERN URL shortener with copy, redirect, and dashboard support.</p>
      </section>
      <ShortenForm onCreated={handleCreated} />
      <UrlList refreshKey={refreshKey} />
    </main>
  );
}
