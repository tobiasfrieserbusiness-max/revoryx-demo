type Props = {
  buyerName: string;
  buyerGender: string;
  buyerRole?: string | null;
  buyerCompany?: string | null;
  industry?: string | null;
  product?: string | null;
  salesGoal?: string | null;
};

export default function BuyerProfileCard({
  buyerName,
  buyerGender,
  buyerRole,
  buyerCompany,
  industry,
  product,
  salesGoal,
}: Props) {
    console.log("Buyer gender:", buyerGender);
  const buyerImage =
  buyerGender === "female"
    ? "/buyers/female-buyer.jpg"
    : "/buyers/male-buyer.jpg";

  return (
    <div
      style={{
        background: "#111827",
        border: "1px solid #1F2937",
        borderRadius: 18,
        padding: 24,
        marginBottom: 20,
        color: "#F9FAFB",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "center",
        }}
      >
        <img
          src={buyerImage}
          alt={buyerName}
          style={{
            width: 140,
            height: 140,
            borderRadius: 18,
            objectFit: "cover",
            border: "1px solid #1F2937",
          }}
        />

        <div style={{ flex: 1 }}>
          <h2
            style={{
              margin: 0,
              fontSize: 30,
            }}
          >
            {buyerName}
          </h2>

          <p
            style={{
              margin: "8px 0",
              color: "#D1D5DB",
            }}
          >
            {buyerRole || "Procurement Manager"}
          </p>

          <p
            style={{
              margin: 0,
              color: "#9CA3AF",
            }}
          >
            {buyerCompany || "Buyer Company"}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3, 1fr)",
              gap: 20,
              marginTop: 24,
            }}
          >
            <Info
              label="Industry"
              value={industry}
            />

            <Info
              label="Product"
              value={product}
            />

            <Info
              label="Goal"
              value={salesGoal}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div>
      <div
        style={{
          color: "#38BDF8",
          fontSize: 13,
        }}
      >
        {label}
      </div>

      <div
        style={{
          marginTop: 6,
          color: "#F9FAFB",
        }}
      >
        {value || "Not defined"}
      </div>
    </div>
  );
}