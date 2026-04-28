import { Dumbbell } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-6 md:mb-0">
          <Dumbbell className="h-8 w-8 text-primary" />
          <span className="text-2xl font-black tracking-tighter text-white uppercase">
            Fit<span className="text-primary">Life</span>
          </span>
        </div>

        <div className="text-gray-500 text-sm mb-6 md:mb-0 text-center md:text-left">
          &copy; {new Date().getFullYear()} FitLife Fitness Center. All rights reserved.
        </div>

        <div className="flex space-x-4">
          <a href="#" className="bg-gray-900 p-2 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-colors">
            <FaFacebook className="w-5 h-5" />
          </a>
          <a href="#" className="bg-gray-900 p-2 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-colors">
            <FaInstagram className="w-5 h-5" />
          </a>
          <a href="#" className="bg-gray-900 p-2 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-colors">
            <FaTiktok className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
