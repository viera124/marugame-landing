"use client";
import Image from "next/image";

export default function MenuGrid() {
  return (
    <div className="space-y-6">
      {/* Baris 1: Udon */}
      <div>
        <Image
          src="/udon.webp"
          alt="Udon"
          width={1200}
          height={400}
          className="w-full h-auto rounded-xl object-contain shadow-sm hover:shadow-md transition bg-[#f9f6f1]"
        />
      </div>

      {/* Baris 2: Tempura & Bento */}
      <div className="flex gap-6">
        <div className="flex-1 bg-[#f9f6f1] rounded-xl p-2">
          <Image
            src="/tempura.webp"
            alt="Tempura"
            width={400}
            height={280}
            className="w-full h-[280px] object-contain rounded-xl shadow-sm hover:shadow-md transition"
          />
        </div>

        <div className="flex-[1.2] bg-[#f9f6f1] rounded-xl p-2">
          <Image
            src="/bento.webp"
            alt="Bento"
            width={500}
            height={280}
            className="w-full h-[280px] object-contain rounded-xl shadow-sm hover:shadow-md transition"
          />
        </div>
      </div>

      {/* Baris 3: Rice, Dessert, Drinks */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-[#f9f6f1] rounded-xl p-2">
          <Image
            src="/rice.webp"
            alt="Rice"
            width={400}
            height={250}
            className="w-full h-[250px] object-contain rounded-xl shadow-sm hover:shadow-md transition"
          />
        </div>
        <div className="bg-[#f9f6f1] rounded-xl p-2">
          <Image
            src="/dessert.webp"
            alt="Dessert"
            width={400}
            height={250}
            className="w-full h-[250px] object-contain rounded-xl shadow-sm hover:shadow-md transition"
          />
        </div>
        <div className="bg-[#f9f6f1] rounded-xl p-2">
          <Image
            src="/drinks.webp"
            alt="Drinks"
            width={400}
            height={250}
            className="w-full h-[250px] object-contain rounded-xl shadow-sm hover:shadow-md transition"
          />
        </div>
      </div>

      {/* Tombol di bawah */}
      <div className="flex justify-center mt-8">
        <button className="border border-gray-800 px-4 py-2 rounded hover:bg-gray-800 hover:text-white transition">
          See All Menu
        </button>
      </div>
    </div>
  );
}