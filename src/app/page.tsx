"use client";

import Image from "next/image";
import Footer from "./components/Footer";
import MenuGrid from "./components/MenuGrid";
import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <main className="flex bg-[#fdfaf5] text-[#2c2c2c] min-h-screen">
      {/* Sidebar Kiri */}
      <Sidebar />

      {/* Konten utama */}
      <div className="ml-60 w-full">
        {/* Hero Banner */}
        <section className="w-full">
          <Image
            src="/promo.webp"
            alt="Sweet Treat Promo"
            width={1200}
            height={600}
            className="w-full object-cover"
            priority
          />
        </section>

        {/* Our Menus */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-semibold mb-8">
            Our Menus
          </h2>
          <MenuGrid />
        </section>

        {/* Description Section */}
        <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">
              Udon. Broth. Tempura. Love.
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Marugame Udon is the best Udon & Tempura from Japan. All recipes
              used are original recipes from Marugame Japan, cooked using
              quality and natural ingredients, processed in each outlet using
              special techniques from Japan and controlled with strict quality
              assurance standards in each outlet.
            </p>
            <button className="border border-gray-800 px-4 py-2 rounded hover:bg-gray-800 hover:text-white transition">
              Read More
            </button>
          </div>

          <div>
            <Image
              src="/udon.webp"
              alt="Udon Bowl"
              width={500}
              height={400}
              className="rounded-lg shadow-md"
            />
          </div>
        </section>

        {/* App Section */}
        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-8">
            <div className="flex justify-center md:justify-start">
              <Image
                src="/apps.webp"
                alt="Marugame Udon App"
                width={350}
                height={500}
                className="rounded-lg shadow-sm"
              />
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4">
                Marugame Udon Indonesia Official App
              </h4>
              <p className="text-gray-600 mb-6">
                Collect{" "}
                <span className="text-red-600 font-semibold">PoinMU</span> & Get
                Coupons. We also give out app-exclusive special coupons every
                month!
              </p>
              <div className="flex gap-4">
                <Image
                  src="/google.webp"
                  alt="Google Play"
                  width={130}
                  height={40}
                />
                <Image
                  src="/appt.webp"
                  alt="App Store"
                  width={130}
                  height={40}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}