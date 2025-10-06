"use client";

import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-gray-800 mt-16">
      {/* Bagian atas */}
      <div className="bg-[#f9f6f1] py-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Subscribe */}
          <div className="flex items-center gap-4">
            <Image
              src="/halal.webp"
              alt="Halal Indonesia"
              width={60}
              height={60}
              className="object-contain"
            />
            <div>
              <h5 className="font-semibold mb-2 text-sm">Subscribe Us:</h5>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="border border-gray-400 text-sm px-3 py-2 rounded w-full focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-red-700 transition text-sm"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Link Navigasi */}
          <div className="flex flex-wrap justify-center text-sm gap-x-4 gap-y-1 text-center md:text-left">
            <a href="#" className="hover:text-red-700 transition">
              Menu
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Promotions
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Store Locations
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Contact Us
            </a>
            <a href="#" className="hover:text-red-700 transition">
              About Us
            </a>
            <a href="#" className="hover:text-red-700 transition">
              App
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Career
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Life at Marugame
            </a>
            <a href="#" className="hover:text-red-700 transition">
              Privacy Policy
            </a>
          </div>

          {/* Ikon Sosial Media */}
          <div className="flex justify-center md:justify-end gap-4 text-gray-700">
            <a href="#" className="hover:text-red-700 transition">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="hover:text-red-700 transition">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-red-700 transition">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="hover:text-red-700 transition">
              <FaYoutube size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Bagian bawah */}
      <div className="bg-black text-white text-xs py-3">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p>
            Customer Hotline Service{" "}
            <a
              href="https://wa.me/628113453345"
              target="_blank"
              rel="noopener noreferrer"
              className=" text-white text-xs py-3"
            >
              +62 811 3453 345 (WA/SMS, or Call)
            </a>
          </p>
          <p className="mt-2 md:mt-0 text-gray-300">
            ©2025 Marugame Udon. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}