"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const personas = [
    {
      id: "german",
      name: "🇩🇪 German Procurement Buyer",
      description: "Risk-focused EU industrial buyer"
    },
    {
      id: "us",
      name: "🇺🇸 US ROI Buyer",
      description: "Fast ROI-driven decision maker"
    },
    {
      id: "french",
      name: "🇫🇷 French Relationship Buyer",
      description: "Trust and long-term partnership focused"
    }
  ];

  const startSimulation = (id: string) => {
    router.push(`/setup?persona=${id}`);
  };

  return (
    <main style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 32, fontWeight: 700 }}>
        AI Sales Simulator
      </h1>

      <p style={{ marginTop: 10, marginBottom: 30 }}>
        Select a buyer persona to start training
      </p>

      <div style={{ display: "grid", gap: 16, maxWidth: 600 }}>
        {personas.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 16
            }}
          >
            <h2 style={{ fontSize: 18 }}>{p.name}</h2>
            <p style={{ color: "#666" }}>{p.description}</p>

            <button
              onClick={() => startSimulation(p.id)}
              style={{
                marginTop: 10,
                padding: "8px 12px",
                background: "black",
                color: "white",
                borderRadius: 8,
                border: "none",
                cursor: "pointer"
              }}
            >
              Start Simulation
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}