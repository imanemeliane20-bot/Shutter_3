
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Blog", path: "/blog" },

];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="absolute left-0 top-0 z-50 w-full px-5 sm:px-8 lg:px-14">
      <nav className="mx-auto flex max-w-375 items-center justify-between border-b border-white/20 py-5">

            {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white sm:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Brand */}
        <Link
          to="/"
          className="absolute font-Titan left-1/2 -translate-x-1/2 text-2xl text-white sm:static sm:translate-x-0 sm:text-3xl"
        >
          shutter <span className="text-accent">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 sm:flex">
          {navigation.filter((item) => item.name !== "About").map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={` font-Titan text-xl uppercase tracking-wider transition-colors ${
                location.pathname === item.path
                  ? "text-accent"
                  : "text-white/75 hover:text-accent"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile right side */}
        <Link
          to="/contact"
          className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-accent sm:hidden"
        >
          Contact <ArrowUpRight size={13} />
        </Link>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`absolute left-5 right-5 top-full overflow-hidden border border-white/10 bg-[#2A0D2A] transition-all duration-300 sm:hidden ${
          menuOpen
            ? "visible max-h-96 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-6">
          {navigation.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-white/10 py-4 text-sm uppercase tracking-wider transition-colors last:border-0 ${
                location.pathname === item.path
                  ? "text-accent"
                  : "text-white hover:text-accent"
              }`}
            >
              <span className="mr-4 text-xs text-white/30">
                0{index + 1}
              </span>
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};
