type BuyerHeaderProps = {
  persona: string | null;
};

export default function BuyerHeader({ persona }: BuyerHeaderProps) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700 }}>
        Revoryx AI Sales Simulation
      </h1>

      <p style={{ color: "#555", marginTop: 8 }}>
        Current Buyer Persona: {persona || "Unknown"}
      </p>
    </div>
  );
}