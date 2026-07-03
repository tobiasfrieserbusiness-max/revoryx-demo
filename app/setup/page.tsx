"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SetupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    persona: "german",

    buyerName: "",
    buyerGender: "male",
    buyerRole: "Procurement Manager",
    buyerCompany: "",

    salesName: "",
    salesCompany: "",

    product: "",
    industry: "",

    salesGoal: "",
  });

  const startSimulation = () => {
    router.push(
      `/simulation?persona=${form.persona}
&buyerName=${encodeURIComponent(form.buyerName)}
&buyerGender=${encodeURIComponent(form.buyerGender)}
&buyerRole=${encodeURIComponent(form.buyerRole)}
&buyerCompany=${encodeURIComponent(form.buyerCompany)}
&salesName=${encodeURIComponent(form.salesName)}
&salesCompany=${encodeURIComponent(form.salesCompany)}
&product=${encodeURIComponent(form.product)}
&industry=${encodeURIComponent(form.industry)}
&salesGoal=${encodeURIComponent(form.salesGoal)}`
    );
  };

  return (
    <main
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: 40,
        color: "#F9FAFB",
      }}
    >
      <h1
        style={{
          fontSize: 42,
          marginBottom: 10,
        }}
      >
        Revoryx Buyer Setup
      </h1>

      <p
        style={{
          color: "#9CA3AF",
          marginBottom: 40,
        }}
      >
        Configure your AI buyer simulation.
      </p>

      <div
        style={{
          display: "grid",
          gap: 24,
        }}
      >
        {/* Buyer Profile */}
        <section style={cardStyle}>
          <h2 style={titleStyle}>
            Buyer Profile
          </h2>

          <Input
            label="Buyer Name"
            value={form.buyerName}
            onChange={(value) =>
              setForm({
                ...form,
                buyerName: value,
              })
            }
          />

          <div style={{ marginTop: 20 }}>
            <label style={labelStyle}>
              Buyer Gender
            </label>

            <select
              value={form.buyerGender}
              onChange={(e) =>
                setForm({
                  ...form,
                  buyerGender: e.target.value,
                })
              }
              style={inputStyle}
            >
              <option value="male">
                Male Buyer
              </option>

              <option value="female">
                Female Buyer
              </option>
            </select>
          </div>

          <Input
            label="Buyer Role"
            value={form.buyerRole}
            onChange={(value) =>
              setForm({
                ...form,
                buyerRole: value,
              })
            }
          />

          <Input
            label="Buyer Company"
            value={form.buyerCompany}
            onChange={(value) =>
              setForm({
                ...form,
                buyerCompany: value,
              })
            }
          />
        </section>

        {/* Sales Profile */}
        <section style={cardStyle}>
          <h2 style={titleStyle}>
            Sales Profile
          </h2>

          <Input
            label="Sales Name"
            value={form.salesName}
            onChange={(value) =>
              setForm({
                ...form,
                salesName: value,
              })
            }
          />

          <Input
            label="Sales Company"
            value={form.salesCompany}
            onChange={(value) =>
              setForm({
                ...form,
                salesCompany: value,
              })
            }
          />
        </section>

        {/* Product Context */}
        <section style={cardStyle}>
          <h2 style={titleStyle}>
            Product Context
          </h2>

          <Input
            label="Product"
            value={form.product}
            onChange={(value) =>
              setForm({
                ...form,
                product: value,
              })
            }
          />

          <Input
            label="Industry"
            value={form.industry}
            onChange={(value) =>
              setForm({
                ...form,
                industry: value,
              })
            }
          />

          <Input
            label="Sales Goal"
            value={form.salesGoal}
            onChange={(value) =>
              setForm({
                ...form,
                salesGoal: value,
              })
            }
          />
        </section>

        <button
          onClick={startSimulation}
          style={{
            background:
              "linear-gradient(135deg, #38BDF8, #A855F7)",
            border: "none",
            color: "white",
            padding: "16px 24px",
            borderRadius: 14,
            fontSize: 18,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Start AI Simulation
        </button>
      </div>
    </main>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div style={{ marginTop: 20 }}>
      <label style={labelStyle}>
        {label}
      </label>

      <input
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        style={inputStyle}
      />
    </div>
  );
}

const cardStyle = {
  background: "#111827",
  border: "1px solid #1F2937",
  borderRadius: 18,
  padding: 28,
};

const titleStyle = {
  marginTop: 0,
  marginBottom: 10,
  fontSize: 24,
};

const labelStyle = {
  display: "block",
  marginBottom: 8,
  color: "#D1D5DB",
};

const inputStyle = {
  width: "100%",
  padding: 14,
  borderRadius: 10,
  border: "1px solid #1F2937",
  background: "#0B1120",
  color: "#F9FAFB",
  fontSize: 15,
};