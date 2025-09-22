"use client";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-5 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-blue-600">ProBiz</h1>
        <nav className="hidden md:flex gap-8 text-gray-600 font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#" className="hover:text-blue-600 transition">Services</a>
          <a href="#" className="hover:text-blue-600 transition">About</a>
          <a href="#" className="hover:text-blue-600 transition">Contact</a>
        </nav>
        <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
          Get Quote
        </button>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-6xl font-extrabold leading-tight mb-6">
          Accelerate Your <span className="text-blue-600">Business Success</span>
        </h2>
        <p className="text-lg text-gray-600 mb-10 max-w-3xl">
          We design and build scalable, high-performing digital solutions for
          ambitious startups and enterprises. From websites to SaaS platforms —
          we deliver excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-5">
          <button
            onClick={() => alert("Get Started Clicked!")}
            className="px-8 py-4 rounded-xl font-semibold shadow-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            🚀 Get Started
          </button>
          <button
            onClick={() => alert("Our Work Clicked!")}
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-gray-100 text-gray-800 hover:bg-gray-200 transition"
          >
            📂 View Our Work
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-10 py-20 bg-white">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-gray-50 rounded-xl shadow hover:shadow-lg transition text-center">
            <h4 className="text-xl font-semibold mb-4">🌐 Web Development</h4>
            <p className="text-gray-600">
              Modern, responsive, and high-performing websites tailored to your
              business needs.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-xl shadow hover:shadow-lg transition text-center">
            <h4 className="text-xl font-semibold mb-4">📱 Mobile Solutions</h4>
            <p className="text-gray-600">
              Cross-platform apps with great design and seamless user
              experience.
            </p>
          </div>
          <div className="p-8 bg-gray-50 rounded-xl shadow hover:shadow-lg transition text-center">
            <h4 className="text-xl font-semibold mb-4">☁️ Cloud Consulting</h4>
            <p className="text-gray-600">
              Scalable and secure cloud infrastructure to power your growth.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        © {new Date().getFullYear()} ProBiz. All rights reserved.
      </footer>
    </main>
  );
}
