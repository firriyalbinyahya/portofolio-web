import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  // State untuk menu yang aktif
  const [activeMenu, setActiveMenu] = useState<string>('/');

  // Fungsi untuk menangani perubahan menu aktif
  const handleMenuClick = (path: string) => {
    setActiveMenu(path);
  };

  return (
    <nav className="bg-transparent fixed top-10 left-0 right-0 p-5 z-10">
      <div className="container justify-center mx-auto flex items-center">
        <ul className="flex space-x-6  text-lg text-white">
          <li>
            <Link
              href="/"
              className={`hover:text-gray-400 transition-all duration-200 ${activeMenu === '/' ? 'bg-blue-900 bg-opacity-20 rounded-full text-gray-300 px-4 py-3' : ''}`}
              onClick={() => handleMenuClick('/')}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className={`hover:text-gray-400 transition-all duration-200 ${activeMenu === '/about' ? 'bg-blue-900 bg-opacity-20 rounded-full text-gray-300 px-4 py-3' : ''}`}
              onClick={() => handleMenuClick('/about')}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className={`hover:text-gray-400 transition-all duration-200 ${activeMenu === '/projects' ? 'bg-blue-900 bg-opacity-20 rounded-full text-gray-300 px-4 py-3' : ''}`}
              onClick={() => handleMenuClick('/projects')}
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className={`hover:text-gray-400 transition-all duration-200 ${activeMenu === '/contact' ? 'bg-blue-900 bg-opacity-20 rounded-full text-gray-300 px-4 py-3' : ''}`}
              onClick={() => handleMenuClick('/contact')}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;