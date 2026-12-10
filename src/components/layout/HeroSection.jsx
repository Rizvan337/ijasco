import { ArrowRight, ArrowUpRight } from "lucide-react";

function HeroSection() {
  return (
    <section id="home" className="overflow-hidden bg-[#f8f4ee]">
      <div className="mx-auto grid min-h-[680px] max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-16 lg:py-16">
        {/* Hero content */}
        <div className="order-2 max-w-xl lg:order-1">
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.28em] text-[#9a7772]">
            A new way to experience fashion
          </p>

          <h1 className="font-serif text-5xl leading-[1.12] tracking-tight text-[#542f3b] sm:text-6xl lg:text-7xl">
            Style that feels
            <span className="block italic text-[#a77e70]">like you.</span>
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-[#746b66] sm:text-base">
            Discover beautiful styles, explore your favourites, and experience a
            more personal way to shop. We bring fashion right to your doorstep.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center gap-3 bg-[#542f3b] px-7 py-4 text-xs font-medium tracking-[0.12em] text-white transition-colors duration-300 hover:bg-[#704653]"
            >
              EXPLORE COLLECTIONS
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#542f3b] transition-colors hover:text-[#a77e70]"
            >
              HOW IT WORKS
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-[#e5dcd2] pt-6">
            <span className="h-px w-10 bg-[#a77e70]" />
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8c7d75]">
              Your Style. Your Comfort. Our Doorstep.
            </p>
          </div>
        </div>

        {/* Hero image */}
        <div className="order-1 relative lg:order-2">
          <div className="relative h-[430px] overflow-hidden sm:h-[540px] lg:h-[590px]">
            <img
              src="/images/ijascohero.png"
              alt="Elegant ivory and gold Indian fashion editorial"
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
            />
          </div>

          <div className="absolute -bottom-5 left-4 bg-[#fffdf9] px-5 py-4 shadow-lg sm:left-8 sm:px-7">
            <p className="font-serif text-lg text-[#542f3b]">
              Fashion, made personal.
            </p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-[#9a8880]">
              Experience IJASCO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
