"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-6">
      
      {/* HERO SECTION */}
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Smart Invoice Management
        </h1>

        <p className="text-gray-400 text-lg mb-6">
          Create, manage and download professional invoices in seconds.
          Simple, fast and built for modern businesses.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/register">
            <button className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 transition">
              Get Started
            </button>
          </Link>

          <Link href="/dashboard">
            <button className="border border-gray-500 px-6 py-2 rounded hover:bg-gray-800 transition">
              Go to Dashboard
            </button>
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl w-full">
        
        <div className="bg-gray-900 p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">⚡ Fast Creation</h3>
          <p className="text-gray-400">
            Generate invoices instantly with an easy-to-use interface.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">📄 PDF Download</h3>
          <p className="text-gray-400">
            Download and print invoices anytime with one click.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">🔒 Secure</h3>
          <p className="text-gray-400">
            Your data is Secure and protected with authentication.
          </p>
        </div>

      </div>

      {/* FOOTER */}
      <div className="mt-16 text-gray-500 text-sm">
        © {new Date().getFullYear()} Invoice App. All rights reserved.
      </div>

    </div>
  );
}