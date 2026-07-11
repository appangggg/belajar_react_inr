import { Link } from "react-router";
import { DIFFICULTIES } from "../lib/utils";
import { useEffect, useState } from "react";

export default function QuizPage() {
  const [difficulty, setDifficulty] = useState("easy");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function ambilDataKategori() {
      try {
        const url = "https://opentdb.com/api_category.php";
        const response = await fetch(url);
        const category = await response.json();

        const items = category.trivia_categories || [];
        setCategories(items);
        setSelectedCategory(items[0]?.id?.toString() || "");
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat kategori");
      } finally {
        setLoading(false);
      }
    }

    ambilDataKategori();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-6">
        <h1 className="text-2xl font-bold text-center">Konfigurasi Quiz</h1>

        <div className="space-y-2">
          <label className="text-sm font-medium">Kategori</label>
          {loading ? (
            <p className="text-sm text-slate-500">Memuat kategori...</p>
          ) : error ? (
            <p className="text-sm text-red-500">{error}</p>
          ) : (
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          )}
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
