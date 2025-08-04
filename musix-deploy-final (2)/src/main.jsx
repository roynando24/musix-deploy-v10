import React from "react";
import ReactDOM from "react-dom/client";

const App = () => (
  <div style={{ color: "white", textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
    <h1>🎵 MusiX MVP - Play Music Freely</h1>
    <p>Halaman Home, Playlist, Login berhasil tampil.</p>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
