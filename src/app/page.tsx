import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[500px] w-full">
        <Image
          src="/banner.jpg" // 👈 apna pic public/banner.jpg me rakho
          alt="Banner"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white text-center px-4">
            Welcome to My Website
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-semibold mb-6">Built with Next.js 15</h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          This is a larger homepage example using only React, TailwindCSS, and
          TypeScript. The layout is clean, responsive, and lightweight with a
          hero banner, intro, and some simple content blocks.
        </p>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-6 bg-gray-100 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-3">⚡ Fast</h3>
            <p className="text-gray-600">
              Next.js 15 ensures speed with modern React features.
            </p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-3">🎨 Styled</h3>
            <p className="text-gray-600">
              TailwindCSS makes styling simple and responsive.
            </p>
          </div>
          <div className="p-6 bg-gray-100 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold mb-3">🛠️ Typed</h3>
            <p className="text-gray-600">
              TypeScript adds safety and scalability to your project.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-indigo-600 text-white text-center py-20 mt-auto">
        <h2 className="text-4xl font-bold mb-4">Get Started Today</h2>
        <p className="max-w-xl mx-auto mb-6">
          Build your modern web app with Next.js 15, TailwindCSS, and TypeScript
          — clean and dependency-free.
        </p>
        <a
          href="/contact"
          className="px-8 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default Home;
