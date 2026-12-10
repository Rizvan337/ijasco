import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    number: "01",
    title: "Ethnic Elegance",
    description: "Timeless traditions, beautifully reimagined.",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85",
    alt: "Traditional Indian women's fashion",
  },
  {
    number: "02",
    title: "Modern Wardrobe",
    description: "Contemporary styles for every day.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85",
    alt: "Modern women's fashion",
  },
  {
    number: "03",
    title: "Occasion Wear",
    description: "Make every special moment memorable.",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=85",
    alt: "Elegant occasion wear",
  },
];

function CollectionsSection() {
  return (
    <section
      id="collections"
      className="bg-[#fffdf9] px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.28em] text-[#a77e70]">
              Discover your style
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#542f3b] sm:text-5xl lg:text-6xl">
              Curated for <span className="italic">you.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#746b66]">
            From timeless traditional pieces to modern favourites, discover
            styles that make you feel confident and beautiful.
          </p>
        </div>

        {/* Collection cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <a key={collection.number} href="#contact" className="group block">
              <div className="relative h-[420px] overflow-hidden bg-[#f2ece5] sm:h-[460px]">
                <img
                  src={collection.image}
                  alt={collection.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 text-xs tracking-[0.2em] text-white">
                  {collection.number}
                </span>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/80">
                      Explore the collection
                    </p>

                    <h3 className="font-serif text-2xl text-white sm:text-3xl">
                      {collection.title}
                    </h3>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/70 text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#542f3b]">
                    <ArrowUpRight size={19} strokeWidth={1.5} />
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-[#746b66]">
                {collection.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CollectionsSection;
