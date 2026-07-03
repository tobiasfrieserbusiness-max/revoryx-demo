import MessageBubble from "./MessageBubble";

type Message = {
  sender: "buyer" | "user";
  text: string;
};

type ChatWindowProps = {
  messages: Message[];
  buyerName: string;
};

export default function ChatWindow({
  messages,
  buyerName,
}: ChatWindowProps) {
  return (
    <div
      style={{
        border: "1px solid lightgray",
        borderRadius: 12,
        padding: 20,
        minHeight: 320,
        marginBottom: 20,
        background: "#fff",
      }}
    >
      {messages.map((message, index) => (
        <MessageBubble
          key={index}
          sender={message.sender}
          text={message.text}
          buyerName={buyerName}
        />
      ))}
    </div>
  );
}