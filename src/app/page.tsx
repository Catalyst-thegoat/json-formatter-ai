"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e: any) {
      setError(e.message);
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e: any) {
      setError(e.message);
    }
  };

  const copy = () => navigator.clipboard.writeText(output);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-xl">{`{}`}</div>
          <span className="text-xl font-bold">JSONFormatter.ai</span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Format & Validate JSON</h1>
          <p className="text-zinc-400 text-lg">Paste, format, and validate your JSON instantly</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="text-sm text-zinc-400 mb-2">Input JSON</div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"key": "value"}'
              className="w-full h-96 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-sm resize-none focus:border-zinc-700 outline-none"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-zinc-400">Formatted Output</span>
              {output && <span className="text-sm text-emerald-400">✓ Valid JSON</span>}
            </div>
            <textarea
              value={output}
              readOnly
              className="w-full h-96 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 font-mono text-sm resize-none text-emerald-400"
              placeholder="Formatted JSON will appear here..."
            />
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-900/20 border border-red-800 text-red-400">
            {error}
          </div>
        )}

        <div className="flex gap-4">
          <button onClick={format} disabled={!input} className="flex-1 py-4 rounded-xl font-bold bg-gradient-to-r from-orange-500 to-amber-600 hover:opacity-90 disabled:opacity-50">
            Format ↲
          </button>
          <button onClick={minify} disabled={!input} className="px-8 py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50">
            Minify
          </button>
          <button onClick={copy} disabled={!output} className="px-8 py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50">
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
