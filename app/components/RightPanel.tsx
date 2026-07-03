import { theme } from "@/lib/theme";

type Props = {
  evaluation: string;
};

export default function RightPanel({
  evaluation,
}: Props) {
  return (
    <aside
      style={{
        width: 320,
        background: theme.colors.panelDark,
        borderLeft: `1px solid ${theme.colors.border}`,
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <div>
        <h2
          style={{
            marginTop: 0,
            color: theme.colors.text,
          }}
        >
          Live AI Coaching
        </h2>

        <p
          style={{
            color: "#9CA3AF",
            fontSize: 14,
          }}
        >
          Real-time buyer analysis and coaching.
        </p>
      </div>

      <div style={cardStyle}>
        <div style={labelStyle}>
          Buyer Trust
        </div>

        <div style={valueStyle}>
          62%
        </div>
      </div>

      <div style={cardStyle}>
        <div style={labelStyle}>
          Buyer Emotion
        </div>

        <div style={valueStyle}>
          Skeptical
        </div>
      </div>

      <div style={cardStyle}>
        <div style={labelStyle}>
          Communication Quality
        </div>

        <div style={valueStyle}>
          Medium
        </div>
      </div>

      <div style={cardStyle}>
        <div style={labelStyle}>
          AI Evaluation
        </div>

        <div
          style={{
            marginTop: 12,
            whiteSpace: "pre-wrap",
            color: "#D1D5DB",
            lineHeight: 1.7,
            fontSize: 14,
          }}
        >
          {evaluation || "No evaluation yet"}
        </div>
      </div>
    </aside>
  );
}

const cardStyle = {
  background: "#111827",
  border: "1px solid #1F2937",
  borderRadius: 14,
  padding: 18,
};

const labelStyle = {
  color: "#9CA3AF",
  fontSize: 13,
};

const valueStyle = {
  color: "#F9FAFB",
  fontSize: 26,
  marginTop: 8,
  fontWeight: 700,
};