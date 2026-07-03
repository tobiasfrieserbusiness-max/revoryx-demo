export default function Topbar() {
  return (
    <header
      style={{
        height: 72,
        borderBottom: "1px solid #1F2937",
        background: "#0B1120",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        borderRadius: 14,
        marginBottom: 24,
      }}
    >
      <div>
        <div style={{ fontSize: 14, color: "#38BDF8" }}>
          Revoryx Simulation Engine
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 22,
            color: "#F9FAFB",
          }}
        >
          AI Buyer Training Console
        </h1>
      </div>

      <div
        style={{
          fontSize: 13,
          color: "#9CA3AF",
        }}
      >
        Live Training Session
      </div>
    </header>
  );
}