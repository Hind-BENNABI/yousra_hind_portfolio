
"use client";

import { useState } from "react";

interface Props {
  onSuccess: () => void;
}

// Replace this with your NEW Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = "33b31067-525e-44cd-bd28-5453f227dc69";

export default function StickyMessage({ onSuccess }: Props) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!message.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: "New Anonymous Portfolio Feedback",
            from_name: "Portfolio Visitor",
            message: message.trim(),
            botcheck: "",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Couldn't send feedback."
        );
      }

      setMessage("");
      onSuccess();

    } catch (err) {
      console.error("Feedback submission error:", err);

      setError(
        "Couldn't send your note. Please try again later."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col">

      <h2 className="font-[Caveat] text-4xl text-gray-800">
        Hi there ♡
      </h2>

      <p className="mt-3 text-sm leading-6 text-gray-700">
        Thank you for visiting my portfolio.
        <br /><br />
        I'd love to know what you think.
      </p>

      <form onSubmit={submit} className="flex flex-1 flex-col">

        <label className="mt-6 text-sm font-medium text-gray-700">
          Leave a little note...
        </label>

        <textarea
          name="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError("");
          }}
          placeholder="Write anything you'd like..."
          required
          maxLength={2000}
          disabled={loading}
          className="mt-3 h-40 w-full resize-none rounded-xl border border-gray-300 bg-white/60 p-4 text-sm outline-none focus:border-sky-400 disabled:opacity-60"
        />

        {error && (
          <p className="mt-2 text-xs text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="mt-6 rounded-full bg-sky-500 py-3 text-white transition hover:bg-sky-600 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Leave Anonymous Feedback"}
        </button>

      </form>
    </div>
  );
}
