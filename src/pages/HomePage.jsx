import { Link } from "react-router";

function HomePage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-4xl w-full flex flex-col items-center gap-10 shadow-xl py-10 rounded-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold underline decoration-2 underline-offset-8">
            Konfigurasi Quiz mu!
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* mapping data konfigurasi quiz */}
        </div>

        <Link
          to={"/quiz"}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500/90 rounded-md font-medium text-white"
        >
          Mulai Quiz
        </Link>
      </div>
    </div>
  );
}

export default HomePage;
