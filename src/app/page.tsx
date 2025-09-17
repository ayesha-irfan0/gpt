import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-20">
      {/* Text Section */}
      <div className="text-center max-w-3xl mb-10">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to <span className="text-blue-600">Your Website</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          A professional and minimal Next.js + TailwindCSS homepage.  
          Clean typography and a short hero image keep things elegant.
        </p>
      </div>

      {/* Short Image Section */}
      <div className="relative w-full max-w-3xl h-44 rounded-lg overflow-hidden shadow">
        <Image
          src="/home.jpg"
          alt="Minimal workspace"
          fill
          className="object-cover"
          priority
        />
      </div>
    </main>
  );
};

export default Home;
