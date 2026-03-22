import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Dumbbell } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs', hasDropdown: true },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const programLinks = [
    { name: 'Weight Training', path: '/programs/weight-training' },
    { name: 'Cardio', path: '/programs/cardio' },
    { name: 'Yoga', path: '/programs/yoga' },
  ];

  return (
    <nav className="bg-zinc-900 text-white fixed w-full z-50 top-0 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <Dumbbell className="h-8 w-8 text-orange-500 group-hover:text-orange-400 transition-colors" />
              <span className="font-bold text-2xl tracking-tighter">FitForge</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.hasDropdown ? (
                  <div
                    className="flex items-center cursor-pointer hover:text-orange-500 transition-colors py-2"
                    onMouseEnter={() => setIsProgramsOpen(true)}
                    onMouseLeave={() => setIsProgramsOpen(false)}
                  >
                    <NavLink to={link.path} className={({isActive}) => isActive ? "text-orange-500 font-medium" : "font-medium"}>
                      {link.name}
                    </NavLink>
                    <ChevronDown className="ml-1 h-4 w-4" />
                    
                    {isProgramsOpen && (
                      <div className="absolute top-full left-0 w-48 bg-zinc-800 rounded-md shadow-xl py-2 mt-0 border border-zinc-700">
                        {programLinks.map((sublink) => (
                          <Link
                            key={sublink.name}
                            to={sublink.path}
                            className="block px-4 py-2 hover:bg-zinc-700 hover:text-orange-400 text-sm"
                          >
                            {sublink.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `font-medium transition-colors hover:text-orange-500 ${isActive ? 'text-orange-500' : ''}`
                    }
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
            <Link to="/contact" className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2 rounded-full font-bold transition-all transform hover:scale-105">
              Join Now
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-white inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <div key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => !link.hasDropdown && setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'text-orange-500' : 'text-gray-300 hover:text-white hover:bg-zinc-800'}`
                  }
                >
                  {link.name}
                </NavLink>
                {link.hasDropdown && (
                  <div className="pl-6 space-y-1">
                    {programLinks.map((sublink) => (
                      <NavLink
                        key={sublink.name}
                        to={sublink.path}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-orange-400' : 'text-gray-400 hover:text-white hover:bg-zinc-800'}`
                        }
                      >
                        {sublink.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 pb-2 text-center">
              <Link to="/contact" onClick={() => setIsOpen(false)} className="inline-block bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-full font-bold transition-colors">
                Join Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
