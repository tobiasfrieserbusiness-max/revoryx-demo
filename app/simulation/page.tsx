"use client";

export const dynamic = "force-dynamic";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import RightPanel from "@/app/components/RightPanel";

import BuyerHeader from "./components/BuyerHeader";
import BuyerProfileCard from "@/app/components/BuyerProfileCard";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

type Message = {
  sender: "buyer" | "user";
  text: string;
};

function SimulationContent() {
  const searchParams = useSearchParams();

  const persona = searchParams.get("persona");

  const buyerCompany =
    searchParams.get("buyerCompany");

  const buyerRole =
    searchParams.get("buyerRole");

  const buyerName =
    searchParams.get("buyerName") || "Buyer";

  const buyerGender =
    searchParams.get("buyerGender") || "male";

  const salesName =
    searchParams.get("salesName");

  const salesCompany =
    searchParams.get("salesCompany");

  const product =
    searchParams.get("product");

  const industry =
    searchParams.get("industry");

  const salesGoal =
    searchParams.get("salesGoal");

  const openingMessage = `
Good afternoon.

Thank you for joining this meeting.

I am ${buyerName}, ${
    buyerRole || "Procurement Manager"
  } at ${buyerCompany || "our company"}.

We are currently evaluating suppliers in the ${
    industry || "industrial"
  } sector, especially regarding ${
    product || "your product"
  }.

Before we discuss pricing, I would like to understand your European market experience, delivery reliability, certifications and how your solution can support our objective: ${
    salesGoal ||
    "evaluating a potential cooperation"
  }.
`;

  const [messages, setMessages] = useState<
    Message[]
  >([
    {
      sender: "buyer",
      text: openingMessage,
    },
  ]);

  const [input, setInput] = useState("");

  const [evaluation, setEvaluation] =
    useState("");

  const saveSession = async () => {
    const response = await fetch(
      "/api/save-session",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          buyerName,
          buyerCompany,
          buyerRole,

          salesName,
          salesCompany,

          product,
          industry,
          salesGoal,

          messages,
          evaluation,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      alert("Training session saved.");
    } else {
      alert(
        "Save failed: " + data.error
      );
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentInput = input;

    setInput("");

    const response = await fetch(
      "/api/chat",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          message: currentInput,

          buyerCompany,
          buyerRole,
          buyerName,
          buyerGender,

          salesName,
          salesCompany,

          product,
          industry,
          salesGoal,

          history: [
            ...messages.map((msg) => ({
              role:
                msg.sender === "buyer"
                  ? "assistant"
                  : "user",

              content: msg.text,
            })),

            {
              role: "user",
              content: currentInput,
            },
          ],

          transcript: [
            ...messages,

            {
              sender: "user",
              text: currentInput,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const buyerMessage: Message = {
      sender: "buyer",

      text:
        data.reply ||
        data.error ||
        "No reply received",
    };

    setEvaluation(
      data.evaluation || ""
    );

    setMessages((prev) => [
      ...prev,
      buyerMessage,
    ]);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 24,
        alignItems: "stretch",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <BuyerHeader
          persona={persona}
        />

<button
  onClick={saveSession}
  style={{
    padding: "12px 18px",
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(135deg, #38BDF8, #A855F7)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
  }}
>
  Save Training Session
</button>

        <BuyerProfileCard
          buyerName={buyerName}
          buyerGender={buyerGender}
          buyerRole={buyerRole}
          buyerCompany={buyerCompany}
          industry={industry}
          product={product}
          salesGoal={salesGoal}
        />

        <div
          style={{
            background: "#111827",
            border:
              "1px solid #1F2937",
            borderRadius: 18,
            padding: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent:
                "flex-end",
              marginBottom: 16,
            }}
          >
            <button
              onClick={saveSession}
              style={{
                padding: "12px 18px",
                borderRadius: 10,
                border: "none",
                background:
                  "linear-gradient(135deg, #38BDF8, #A855F7)",
                color: "white",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Save Training Session
            </button>
          </div>

          <ChatWindow
            messages={messages}
            buyerName={buyerName}
          />

          <ChatInput
            input={input}
            setInput={setInput}
            sendMessage={sendMessage}
          />
        </div>
      </div>

      <RightPanel
        evaluation={evaluation}
      />
    </div>
  );
}

export default function SimulationPage() {
  return (
    <Suspense
      fallback={
        <div>
          Loading simulation...
        </div>
      }
    >
      <SimulationContent />
    </Suspense>
  );
}