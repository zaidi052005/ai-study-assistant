"use client";

import { useState } from "react";

export default function Home() {
  const [text, settext] = useState("");
  const [result, setresult] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);


  

async function callAI(type : string) {
  setLoading(true);
  setresult("Thinking...");

  try {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        type, // 2 bec
      }),
    });

    const data = await res.json();

    if (data.response) {
      setresult(data.response);
    } else {
      setresult("No response from AI.");
    }
  } catch (error) {
    setresult("Something went wrong. Try again.");
  } finally {
    setLoading(false);
  }

  console.log("BUTTON CLICKED");
}
  function explain() {
  callAI("explain");
  }

  function flashcards() {
    callAI("flashcards")
  }

  function quiz() {
  callAI("quiz");
  }

  function clear() {
    settext("");
    setresult("");
  }

  async function handlecopy() {
    if (!result) {
      alert("Nothing to copy!");
      return;
    }

    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("Copy failed! Try again.");
    }
  }

  async function summarize() {
    if (text.trim() === "") {
      setresult("Please enter some text to summarize.");
      return;
    }

   callAI("summarize")
  }
  const buttons: { label: string; action: () => void }[] = [
    { label: "Summarize", action: () => callAI("summarize") },
    { label: "Explain", action: () => callAI("explain") },
    { label: "Generate Flashcards", action: () => callAI("flashcards") },
    { label: "Generate Quiz", action: () => callAI("quiz") },
    { label: "Copy Result", action: handlecopy },
    { label: "Clear", action: () => { settext(""); setresult(""); } },
  ];
  return (
    <div className="max-w-[700px] mx-auto text-center px-4">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-10">
        My Study Buddy
      </h1>

      <p className="mt-10 text-gray-600">
        Paste your notes and instantly get summaries, explanations, and flashcards powered by AI.
      </p>

      <textarea
        className="
          mt-5 p-4 rounded-xl bg-white border border-gray-300 
          w-full shadow-md text-left leading-relaxed 
          min-h-20 max-w-[700px]
        "
        placeholder="Please Enter The Text"
        value={text}
        onChange={(e) => settext(e.target.value)}
      />

     <div className="mt-10 flex flex-wrap justify-center">
  {buttons.map(({ label, action }) => (
    <button
      key={label}
      onClick={action}
      className="
        border-2 border-black px-4 py-2 m-3 
        bg-gray-100 rounded-md text-black 
        hover:bg-gray-200 cursor-pointer 
        transition active:scale-95
      "
    >
      {loading && label === "Summarize" ? "Thinking..." : label}
    </button>
  ))}
</div>


      <div
        className="
          border-2 border-black bg-gray-100 p-4 mt-10 rounded-md 
          whitespace-pre-wrap max-h-[400px] overflow-y-auto text-left
        "
      >
        {result}
        {copied && <p>Copied to clipboard!</p>}
      </div>
    </div>
  );
}