import { Search, MessageCircle, House, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore our curated collections and find styles that reflect your personality.",
    icon: Search,
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Get in touch with us and share your favourite styles, preferences and requirements.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Experience",
    description:
      "Enjoy a personalised fashion shopping experience, brought right to your doorstep.",
    icon: House,
  },
];

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#faf6f0] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-[#956b5c]">
            The IJASCO Experience
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#542532] md:text-5xl lg:text-6xl">
            Fashion, made <span className="italic">personal.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#75645e] md:text-base">
            A simple and personalised shopping journey. Discover your favourite
            styles and enjoy the convenience of shopping at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group border-t border-[#dfcfc2] pt-8 text-center transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-[#efe3d8] text-[#642d3b] transition-colors duration-300 group-hover:bg-[#642d3b] group-hover:text-white">
                  <Icon size={27} strokeWidth={1.4} />
                </div>

                <p className="mb-3 text-xs tracking-[0.2em] text-[#a17b68]">
                  STEP {step.number}
                </p>

                <h3 className="font-serif text-3xl text-[#542532]">
                  {step.title}
                </h3>

                <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#75645e]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#collections"
            className="group inline-flex items-center gap-3 bg-[#642d3b] px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#49202b]"
          >
            Explore Collections
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
