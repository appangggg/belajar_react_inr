import { Link } from "react-router";

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-8 p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold underline decoration-2 underline-offset-8">
          Quiz App
        </h1>
        <p className="text-slate-500 mt-3">
          Uji pengetahuanmu dengan soal-soal dari OpenTDB.
        </p>
      </div>

      <Link
        to="/quiz"
        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-md font-medium text-white"
      >
        Buat Quiz
      </Link>
    </div>
  );
}

export default HomePage;
