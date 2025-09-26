import { useState } from "react";

export default function App() {
  const [api, setApi] = useState("(not called yet)");

  async function ping() {
    try {
      const res = await fetch("http://localhost:3001/health");
      const json = await res.json();
      setApi(JSON.stringify(json, null, 2));
    } catch (e: any) {
      setApi("Error: " + e.message);
    }
  }

  return (
    <main style={{fontFamily:"ui-sans-serif,system-ui", padding:24}}>
      <h1 style={{fontSize:28, marginBottom:8}}>fr8x · MVP Console</h1>
      <p style={{opacity:.8, marginBottom:16}}>Day 1 — Frontend ↔ Backend</p>
      <button onClick={ping} style={{padding:"8px 12px", borderRadius:8}}>
        Test backend /health
      </button>
      <pre style={{marginTop:16, background:"#111", color:"#0f0", padding:12, borderRadius:8, minHeight:80}}>
        {api}
      </pre>
    </main>
  );
}
