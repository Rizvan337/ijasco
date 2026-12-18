import { MessageCircle, Phone, ArrowUpRight, Heart } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

const WHATSAPP_NUMBER = "910000000000";
const PHONE_NUMBER = "+910000000000";
const INSTAGRAM_URL = "https://www.instagram.com/your-ijasco-page/";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="bg-[#542532] px-6 pb-8 pt-16 text-white md:px-12 lg:px-20 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        {/* Main footer content */}
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          {/* <div className="lg:col-span-1">
            <a
              href="#home"
              className="inline-block font-serif text-4xl tracking-[0.12em] text-[#fffaf5]"
            >
              IJASCO
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
              Discover styles that feel like you. Enjoy a more personal fashion
              experience, brought right to your doorstep.
            </p>

            <p className="mt-6 font-serif text-lg italic text-[#e5cbb6]">
              Your Style. Your Comfort. Our Doorstep.
            </p>
          </div> */}

          <div className="lg:col-span-1">
            <a
              href="#home"
              className="inline-block transition-opacity duration-300 hover:opacity-85"
              aria-label="IJASCO home"
            >
              <img
                src="/images/ijasco-primary-logo.png"
                alt="IJASCO — Your Style. Your Comfort. Our Doorstep."
                className="h-auto w-full max-w-[190px]"
              />
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Discover styles that feel like you. Enjoy a more personal fashion
              experience, brought right to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#collections"
                  className="transition-colors hover:text-white"
                >
                  Collections
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  className="transition-colors hover:text-white"
                >
                  How It Works
                </a>
              </li>

              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  Our Story
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Our Collections
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <a
                  href="#collections"
                  className="transition-colors hover:text-white"
                >
                  Ethnic Elegance
                </a>
              </li>

              <li>
                <a
                  href="#collections"
                  className="transition-colors hover:text-white"
                >
                  Modern Wardrobe
                </a>
              </li>

              <li>
                <a
                  href="#collections"
                  className="transition-colors hover:text-white"
                >
                  Occasion Wear
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Get In Touch
            </h3>

            <div className="space-y-5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <MessageCircle size={17} />
                WhatsApp
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <Phone size={17} />
                Call Us
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <FontAwesomeIcon icon={faInstagram} className="text-lg" />
                Instagram
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-white/50">
            © {currentYear} IJASCO. All rights reserved.
          </p>

          <a
            href="#home"
            className="text-xs uppercase tracking-[0.15em] text-[#e5cbb6] transition-colors hover:text-white"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
