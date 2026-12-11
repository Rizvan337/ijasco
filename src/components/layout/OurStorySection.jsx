import { ArrowUpRight, Heart, Shirt, House } from "lucide-react";

const values = [
  {
    icon: Shirt,
    title: "Thoughtful Styles",
    description: "Collections chosen with care.",
  },
  {
    icon: Heart,
    title: "Personal Touch",
    description: "A shopping experience that feels personal.",
  },
  {
    icon: House,
    title: "At Your Doorstep",
    description: "Fashion brought closer to you.",
  },
];

function OurStorySection() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          {/* Story content */}
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#956b5c]">
              A Little About IJASCO
            </p>

            <h2 className="max-w-xl font-serif text-4xl leading-[1.2] text-[#542532] md:text-5xl lg:text-[3.25rem]">
              {" "}
              Fashion should feel as personal as{" "}
              <span className="italic">you are.</span>
            </h2>

            <div className="mt-7 h-px w-16 bg-[#b99578]" />

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#75645e] md:text-base">
              At IJASCO, we believe discovering your favourite style should be
              an enjoyable and personal experience. Fashion is more than what
              you wear — it's how you express yourself.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-8 text-[#75645e] md:text-base">
              Explore our thoughtfully selected collections, share the styles
              you love, and enjoy the convenience of a personalised shopping
              experience brought right to your doorstep.
            </p>

            <a
              href="#collections"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#642d3b] pb-2 text-xs font-medium uppercase tracking-[0.16em] text-[#642d3b] transition-colors hover:text-[#956b5c]"
            >
              Discover Our Collections
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Brand statement */}
          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#642d3b] px-8 py-16 text-center md:min-h-[480px] md:px-14">
            <div className="absolute inset-5 border border-white/20" />

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

            <div className="relative z-10 max-w-md">
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#e5cbb6]">
                The IJASCO Promise
              </p>

              <div className="mx-auto my-8 h-px w-12 bg-[#c9a17d]" />

              <h3 className="font-serif text-4xl leading-tight text-[#fffaf5] md:text-5xl">
                Your Style.
                <br />
                Your Comfort.
                <br />
                <span className="italic text-[#e5cbb6]">Our Doorstep.</span>
              </h3>

              <p className="mx-auto mt-8 max-w-xs text-sm leading-7 text-white/75">
                A more personal way to discover fashion, wherever you feel most
                comfortable.
              </p>

              <div className="mx-auto mt-9 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-[#e5cbb6]">
                <Heart size={17} strokeWidth={1.3} />
              </div>
            </div>
          </div>
        </div>

        {/* Brand values */}
        <div className="mt-24 grid gap-10 border-t border-[#e9ded5] pt-12 md:grid-cols-3 md:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div key={value.title} className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5eee7] text-[#642d3b]">
                  <Icon size={21} strokeWidth={1.4} />
                </div>

                <div>
                  <p className="font-serif text-xl text-[#542532]">
                    {value.title}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#75645e]">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurStorySection;
