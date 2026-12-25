import { MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { siteConfig } from "../../config/site.js";

const currentYear = new Date().getFullYear();

function Footer() {
  const { contact } = siteConfig;

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}`
    : null;

  const phoneUrl = contact.phoneNumber ? `tel:${contact.phoneNumber}` : null;

  return (
    <footer className="bg-[#542532] px-6 pb-8 pt-16 text-white md:px-12 lg:px-20 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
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

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              {[
                ["Home", "#home"],
                ["Collections", "#collections"],
                ["How It Works", "#how-it-works"],
                ["Our Story", "#about"],
                ["Contact Us", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Our Collections
            </h3>

            <ul className="space-y-4 text-sm text-white/70">
              {["Ethnic Elegance", "Modern Wardrobe", "Occasion Wear"].map(
                (collection) => (
                  <li key={collection}>
                    <a
                      href="#collections"
                      className="transition-colors hover:text-white"
                    >
                      {collection}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#e5cbb6]">
              Get In Touch
            </h3>

            <div className="space-y-5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact IJASCO on WhatsApp"
                  className="group flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <MessageCircle size={17} />
                  WhatsApp
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              )}

              {phoneUrl && (
                <a
                  href={phoneUrl}
                  className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                  aria-label="Call IJASCO"
                >
                  <Phone size={17} />
                  Call Us
                </a>
              )}

              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit IJASCO on Instagram"
                  className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
                >
                  <FontAwesomeIcon icon={faInstagram} className="text-lg" />
                  Instagram
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-white/50">
            © {currentYear} {siteConfig.name}. All rights reserved.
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
