type ChatInputProps = {
  input: string;
  setInput: (value: string) => void;
  sendMessage: () => void;
};

export default function ChatInput({
  input,
  setInput,
  sendMessage
}: ChatInputProps) {
  return (
    <div>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={4}
        placeholder="Type your sales response here..."
        style={{
          width: "100%",
          padding: 12,
          marginBottom: 16,
          borderRadius: 8,
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          background: "black",
          color: "white",
          padding: "12px 25px",
          borderRadius: 8,
          border: "none",
          cursor: "pointer"
        }}
      >
        Send
      </button>
    </div>
  );
}