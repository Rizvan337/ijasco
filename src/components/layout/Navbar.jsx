import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fffdf9]">
      {/* Announcement strip */}
      <div className="bg-[#542532] px-4 py-2.5 text-center">
        <p className="text-[9px] font-medium tracking-[0.2em] text-[#faf6f0] sm:text-[10px]">
          A MORE PERSONAL WAY TO EXPERIENCE FASHION
        </p>
      </div>

      {/* Main navigation */}
      <nav
        className="relative border-b border-[#e9e0d8]"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[86px] lg:px-16">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex flex-col items-start"
            aria-label="IJASCO home"
          >
            <span className="font-serif text-[31px] leading-none tracking-[0.14em] text-[#542532] transition-opacity duration-300 group-hover:opacity-75 sm:text-[35px]">
              IJASCO
            </span>

            <span className="mt-2 text-[8px] font-medium tracking-[0.22em] text-[#956b5c]">
              YOUR STYLE. YOUR COMFORT.
            </span>
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-10">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-3 text-[12px] font-medium tracking-[0.06em] text-[#51464a] transition-colors duration-300 hover:text-[#542532] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#956b5c]"
              >
                {link.label}

                <span className="absolute bottom-1 left-0 h-px w-0 bg-[#956b5c] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop contact button */}
          <a
            href="#contact"
            className="hidden items-center gap-2 border border-[#542532] px-5 py-3 text-[10px] font-medium tracking-[0.14em] text-[#542532] transition-all duration-300 hover:bg-[#542532] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#956b5c] lg:inline-flex"
          >
            GET IN TOUCH
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="flex h-11 w-11 items-center justify-center text-[#542532] transition-colors hover:bg-[#f5eee8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#956b5c] lg:hidden"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={23} strokeWidth={1.5} />
            ) : (
              <Menu size={23} strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`absolute left-0 top-full w-full border-b border-[#e9e0d8] bg-[#fffdf9] shadow-lg transition-all duration-300 lg:hidden ${
            isMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
        >
          <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-5 sm:px-8">
            {navigationLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#eee7df] py-4 text-sm text-[#51464a] transition-colors hover:text-[#542532]"
              >
                <span>{link.label}</span>
                <span className="text-[10px] tracking-wider text-[#956b5c]">
                  0{index + 1}
                </span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 bg-[#542532] px-5 py-4 text-[10px] font-medium tracking-[0.15em] text-white transition-colors hover:bg-[#704653]"
            >
              GET IN TOUCH
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
