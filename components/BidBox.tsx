"use client";

import { useState } from "react";
import { createClient } from "../lib/supabase/client";

type BidBoxProps = {
  itemId: number;
  currentPrice: number;
  bidIncrement: number;
};

export default function BidBox({
  itemId,
  currentPrice,
  bidIncrement,
}: BidBoxProps) {
  const supabase = createClient();

  const [amount, setAmount] = useState(currentPrice + bidIncrement);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitBid() {
    setLoading(true);
    setMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Du skal være logget ind for at byde.");
      setLoading(false);
      return;
    }

    if (amount < currentPrice + bidIncrement) {
      setMessage(`Buddet skal mindst være ${currentPrice + bidIncrement}.`);
      setLoading(false);
      return;
    }

    const { error: bidError } = await supabase.from("bids").insert({
      item_id: itemId,
      user_id: user.id,
      amount: amount,
      is_auto_bid: false,
    });

    if (bidError) {
      setMessage(bidError.message);
      setLoading(false);
      return;
    }

    const { error: itemError } = await supabase
      .from("items")
      .update({ current_price: amount })
      .eq("id", itemId);

    if (itemError) {
      setMessage(itemError.message);
      setLoading(false);
      return;
    }

    setMessage("Bud gemt.");
    window.location.reload();
  }

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        min={currentPrice + bidIncrement}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "12px",
          borderRadius: "8px",
          border: "1px solid #d1d5db",
          boxSizing: "border-box",
        }}
      />

      <button
        onClick={submitBid}
        disabled={loading}
        style={{
          backgroundColor: "#111827",
          color: "white",
          border: "none",
          padding: "12px 18px",
          borderRadius: "8px",
          cursor: "pointer",
          width: "100%",
          fontSize: "15px",
        }}
      >
        {loading ? "Gemmer bud..." : "Afgiv bud"}
      </button>

      {message && (
        <p style={{ marginTop: "12px", color: "#b91c1c" }}>{message}</p>
      )}
    </div>
  );
}