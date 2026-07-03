export default function Sidebar() {
  return (
    <aside
      style={{
        width: 260,
        background: "#0B1120",
        borderRight: "1px solid #1F2937",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 30,
      }}
    >
      <div>
        <img
          src="/revoryx-logo.jpg"
          alt="Revoryx"
          style={{
            width: "100%",
            borderRadius: 12,
          }}
        />
      </div>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <button style={navButton}>
          Dashboard
        </button>

        <button style={navButton}>
          Simulations
        </button>

        <button style={navButton}>
          Buyer Setup
        </button>

        <button style={navButton}>
          Analytics
        </button>

        <button style={navButton}>
          Training History
        </button>
      </nav>
    </aside>
  );
}

const navButton = {
  background: "#111827",
  color: "#F9FAFB",
  border: "1px solid #1F2937",
  borderRadius: 10,
  padding: "12px 16px",
  textAlign: "left" as const,
  cursor: "pointer",
  fontSize: 15,
};