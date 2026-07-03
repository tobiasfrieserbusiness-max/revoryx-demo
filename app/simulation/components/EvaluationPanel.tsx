type Props = {
  evaluation: string;
};

export default function EvaluationPanel({
  evaluation,
}: Props) {
  if (!evaluation) return null;

  return (
    <div
      style={{
        marginTop: 20,
        padding: 24,
        background: "#ffffff",
        borderRadius: 14,
        border: "2px solid #111",
      }}
    >
      <h2
        style={{
          marginBottom: 18,
          fontSize: 24,
        }}
      >
        AI Sales Evaluation
      </h2>

      <div
        style={{
          whiteSpace: "pre-wrap",
          lineHeight: 1.8,
          fontSize: 16,
        }}
      >
        {evaluation}
      </div>
    </div>
  );
}