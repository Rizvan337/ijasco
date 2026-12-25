import { MessageCircle, Phone, ArrowUpRight, Clock, House } from "lucide-react";

import { siteConfig } from "../../config/site.js";

const message = encodeURIComponent(
  "Hello IJASCO! I'm interested in exploring your collections. Could you please share more details?",
);

function ContactSection() {
  const { contact } = siteConfig;

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}?text=${message}`
    : null;

  const phoneUrl = contact.phoneNumber ? `tel:${contact.phoneNumber}` : null;

  return (
    <section
      id="contact"
      className="bg-[#faf6f0] px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#956b5c]">
            We'd Love To Hear From You
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#542532] md:text-5xl lg:text-6xl">
            Let's find your next <span className="italic">favourite look.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#75645e] md:text-base">
            Have a style in mind? Want to know more about our collections? We're
            just a message away.
          </p>
        </div>

        {/* Contact panel */}
        <div className="grid overflow-hidden bg-white shadow-sm lg:grid-cols-2">
          {/* Left content */}
          <div className="flex flex-col justify-center bg-[#642d3b] px-8 py-14 text-white md:px-14 lg:px-16 lg:py-20">
            <p className="text-xs uppercase tracking-[0.25em] text-[#e5cbb6]">
              Your Personal Shopping Journey
            </p>

            <h3 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">
              A conversation is where great style begins.
            </h3>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/75">
              Tell us what you're looking for. Our team will help you explore
              styles and guide you through your personal doorstep shopping
              experience.
            </p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex w-fit items-center gap-3 bg-[#f5e9dc] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#642d3b] transition-colors hover:bg-white"
              >
                <MessageCircle size={17} />
                Chat on WhatsApp
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            )}
          </div>

          {/* Right contact details */}
          <div className="flex flex-col justify-center px-8 py-14 md:px-14 lg:px-16 lg:py-20">
            <p className="text-xs uppercase tracking-[0.25em] text-[#956b5c]">
              Get In Touch
            </p>

            <h3 className="mt-4 font-serif text-3xl text-[#542532]">
              We're here to help.
            </h3>

            <div className="mt-10 space-y-9">
              {/* WhatsApp */}
              {contact.whatsappNumber && (
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eee7] text-[#642d3b]">
                    <MessageCircle size={21} strokeWidth={1.4} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#956b5c]">
                      WhatsApp
                    </p>

                    <a
                      href={`https://wa.me/${contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-base text-[#542532] transition-colors hover:text-[#956b5c]"
                    >
                      {contact.whatsappNumber}
                    </a>

                    <p className="mt-1 text-sm text-[#8b7a73]">
                      Message us about your favourite styles.
                    </p>
                  </div>
                </div>
              )}

              {/* Phone */}
              {contact.phoneNumber && (
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eee7] text-[#642d3b]">
                    <Phone size={21} strokeWidth={1.4} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#956b5c]">
                      Call Us
                    </p>

                    <a
                      href={`tel:${contact.phoneNumber}`}
                      className="mt-2 inline-block text-base text-[#542532] transition-colors hover:text-[#956b5c]"
                    >
                      {contact.phoneNumber}
                    </a>

                    <p className="mt-1 text-sm text-[#8b7a73]">
                      Speak with us directly.
                    </p>
                  </div>
                </div>
              )}

              {/* Shopping Experience */}
              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eee7] text-[#642d3b]">
                  <Clock size={21} strokeWidth={1.4} />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-[#956b5c]">
                    Shopping Experience
                  </p>

                  <p className="mt-2 text-base text-[#542532]">
                    By Personal Arrangement
                  </p>

                  <p className="mt-1 text-sm text-[#8b7a73]">
                    Contact us to discuss your preferences.
                  </p>
                </div>
              </div>

              {/* Service Area */}
              {contact.serviceCity && (
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eee7] text-[#642d3b]">
                    <House size={21} strokeWidth={1.4} />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#956b5c]">
                      Our Service Area
                    </p>

                    <p className="mt-2 text-base text-[#542532]">
                      {contact.serviceCity}, {contact.country}
                    </p>

                    <p className="mt-1 text-sm text-[#8b7a73]">
                      Personalised doorstep shopping in our local area.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Brand tagline */}
            <div className="mt-12 border-t border-[#e9ded5] pt-7">
              <p className="font-serif text-xl italic text-[#956b5c]">
                {siteConfig.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
