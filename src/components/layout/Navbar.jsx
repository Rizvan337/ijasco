// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// const navigationLinks = [
//   { label: "Home", href: "#home" },
//   { label: "Collections", href: "#collections" },
//   { label: "Traditional Wear", href: "#traditional" },
//   { label: "Western Wear", href: "#western" },
//   { label: "About Us", href: "#about" },
// ];

// function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <header className="sticky top-0 z-50 border-b border-[#e9e0d8] bg-[#fffdf9]">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
//         {/* Brand */}
//         <a
//           href="#home"
//           onClick={closeMenu}
//           className="text-3xl font-semibold tracking-[0.2em] text-[#542f3b]"
//         >
//           IJASCO
//         </a>

//         {/* Desktop navigation */}
//         <div className="hidden items-center gap-8 lg:flex">
//           {navigationLinks.map((link) => (
//             <a
//               key={link.label}
//               href={link.href}
//               className="text-sm text-[#51464a] transition-colors hover:text-[#542f3b]"
//             >
//               {link.label}
//             </a>
//           ))}
//         </div>

//         {/* Desktop CTA */}
//         <a
//           href="#contact"
//           className="hidden bg-[#542f3b] px-6 py-3 text-sm text-white transition-colors hover:bg-[#704653] lg:inline-block"
//         >
//           Contact Us
//         </a>

//         {/* Mobile menu button */}
//         <button
//           type="button"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//           className="text-[#542f3b] lg:hidden"
//           aria-label={isMenuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={isMenuOpen}
//         >
//           {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
//         </button>
//       </nav>

//       {/* Mobile navigation */}
//       {isMenuOpen && (
//         <div className="border-t border-[#e9e0d8] bg-[#fffdf9] px-6 py-5 lg:hidden">
//           <div className="flex flex-col gap-5">
//             {navigationLinks.map((link) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 onClick={closeMenu}
//                 className="text-sm text-[#51464a] hover:text-[#542f3b]"
//               >
//                 {link.label}
//               </a>
//             ))}

//             <a
//               href="#contact"
//               onClick={closeMenu}
//               className="bg-[#542f3b] px-5 py-3 text-center text-sm text-white"
//             >
//               Contact Us
//             </a>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Navbar;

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
      <div className="bg-[#542f3b] px-4 py-2 text-center">
        <p className="text-[10px] font-medium tracking-[0.18em] text-[#f8eee8] sm:text-xs">
          A MORE PERSONAL WAY TO EXPERIENCE FASHION
        </p>
      </div>

      {/* Main navigation */}
      <nav
        className="relative border-b border-[#eee7df]"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[88px] lg:px-16">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex flex-col items-start"
            aria-label="IJASCO home"
          >
            <span className="font-serif text-[30px] leading-none tracking-[0.16em] text-[#542f3b] transition-opacity group-hover:opacity-75 sm:text-[34px]">
              IJASCO
            </span>

            <span className="mt-1.5 text-[8px] tracking-[0.28em] text-[#9b817e]">
              THE ART OF PERSONAL STYLE
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 xl:gap-10 lg:flex">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-2 text-[13px] font-medium tracking-[0.04em] text-[#51464a] transition-colors hover:text-[#542f3b]"
              >
                {link.label}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#542f3b] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop contact button */}
          <a
            href="#contact"
            className="hidden items-center gap-2 border border-[#542f3b] px-5 py-3 text-[11px] font-medium tracking-[0.12em] text-[#542f3b] transition-all duration-300 hover:bg-[#542f3b] hover:text-white lg:inline-flex"
          >
            GET IN TOUCH
            <ArrowUpRight size={15} strokeWidth={1.5} />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="flex h-11 w-11 items-center justify-center text-[#542f3b] transition-colors hover:bg-[#f5eee8] lg:hidden"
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
          className={`absolute left-0 top-full w-full border-b border-[#eee7df] bg-[#fffdf9] shadow-lg transition-all duration-300 lg:hidden ${
            isMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 pointer-events-none"
          }`}
          aria-hidden={!isMenuOpen}
        >
          <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-5 sm:px-8">
            {navigationLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="flex items-center justify-between border-b border-[#eee7df] py-4 text-sm text-[#51464a] transition-colors hover:text-[#542f3b]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#b19b91]">0{index + 1}</span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="mt-5 flex items-center justify-center gap-2 bg-[#542f3b] px-5 py-4 text-xs font-medium tracking-[0.14em] text-white transition-colors hover:bg-[#704653]"
            >
              GET IN TOUCH
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
