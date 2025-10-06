export default function Sidebar() {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-60 bg-white shadow-sm border-r border-gray-200 flex-col justify-between py-6">
      {/* Logo */}
      <div>
        <div className="flex flex-col items-center mb-6">
          <img src="/iconsb.webp" alt="Marugame Udon" className="w-30 mb-3" />
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-col text-gray-700 text-sm px-6 space-y-4">
          <li className="hover:text-red-600 cursor-pointer">Menu</li>
          <li className="hover:text-red-600 cursor-pointer">Promotions</li>
          <li className="hover:text-red-600 cursor-pointer">Store Locations</li>
          <li className="hover:text-red-600 cursor-pointer">Contact Us</li>
          <li className="hover:text-red-600 cursor-pointer">About Us</li>
          <li className="hover:text-red-600 cursor-pointer">Life at Marugame</li>
          <li className="hover:text-red-600 cursor-pointer">Join Our Team</li>
          <li className="hover:text-red-600 cursor-pointer">App</li>
        </ul>
      </div>

      {/* Footer / Legal info */}
      <div className="text-center px-6 mt-8 text-xs text-gray-400">
        <p>©2025 Marugame Udon</p>
        <p>All rights reserved.</p>
      </div>
    </aside>
  );
}