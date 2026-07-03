type MessageBubbleProps = {
  sender: "buyer" | "user";
  text: string;
  buyerName: string;
};

export default function MessageBubble({
  sender,
  text,
  buyerName,
}: MessageBubbleProps) {
  const isBuyer = sender === "buyer";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isBuyer ? "flex-start" : "flex-end",
        marginBottom: 14,
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: 14,
          borderRadius: 12,
          background: isBuyer ? "#f1f1f1" : "#000",
          color: isBuyer ? "#000" : "#fff",
        }}
      >
        <strong>{isBuyer ? buyerName : "You"}</strong>
        <div style={{ marginTop: 6 }}>{text}</div>
      </div>
    </div>
  );
}