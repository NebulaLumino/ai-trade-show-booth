"use client";

import { useState } from "react";

const BOOTH_SIZES = ["10x10 (100 sq ft)", "10x20 (200 sq ft)", "20x20 (400 sq ft)", "40x40 (1600 sq ft)", "Island/roundabout"];
const BUDGET_TIERS = ["Low ($1k-$5k)", "Medium ($5k-$20k)", "High ($20k-$50k)", "Premium ($50k+)"];

export default function TradeShowBoothPage() {
  const [form, setForm] = useState({
    eventName: "",
    targetAudience: "",
    productService: "",
    boothSize: BOOTH_SIZES[1],
    teamSize: "3-5",
    budgetTier: BUDGET_TIERS[1],
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.eventName || !form.productService) {
      setError("Please fill in event name and product/service.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent mb-2">
            Trade Show Booth Strategy Generator
          </h1>
          <p className="text-gray-400">Generate complete trade show booth strategies and execution plans</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Event Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Event Name *</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                placeholder="e.g., SaaStr Annual 2026"
                value={form.eventName}
                onChange={(e) => setForm({ ...form, eventName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Product / Service *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 resize-none"
                rows={3}
                placeholder="e.g., B2B cybersecurity platform for mid-market companies..."
                value={form.productService}
                onChange={(e) => setForm({ ...form, productService: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Audience</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 resize-none"
                rows={2}
                placeholder="e.g., CTOs and Security Directors at 100-1000 employee companies..."
                value={form.targetAudience}
                onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Booth Size</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                  value={form.boothSize}
                  onChange={(e) => setForm({ ...form, boothSize: e.target.value })}
                >
                  {BOOTH_SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Team Size</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                  value={form.teamSize}
                  onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                >
                  {["1-2", "3-5", "6-10", "10+"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Budget Tier</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                value={form.budgetTier}
                onChange={(e) => setForm({ ...form, budgetTier: e.target.value })}
              >
                {BUDGET_TIERS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Strategy"}
            </button>
          </div>

          {/* Output */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Strategy</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated strategy will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
