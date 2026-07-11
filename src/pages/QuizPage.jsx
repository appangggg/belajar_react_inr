import { Link } from "react-router";
import { DIFFICULTIES } from "../lib/utils";
import { useState } from "react";

export default function QuizPage() {
  const [difficulty, setDifficulty] = useState("easy");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-6">
        <h1 className="text-2xl font-bold text-center">Konfigurasi Quiz</h1>

        <div className="space-y-2">
          <label className="text-sm font-medium">Kategori</label>
        </div>

        {/* Tingkat kesulitan — data statis dari utils.js */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Tingkat Kesulitan</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          >
            {DIFFICULTIES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.emoji} {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Jumlah Soal</label>
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Mulai Quiz
        </button>

        <Link
          to="/"
          className="block text-center text-sm text-slate-500 hover:underline"
        >
          Kembali
        </Link>
      </div>
    </div>
  );
}
