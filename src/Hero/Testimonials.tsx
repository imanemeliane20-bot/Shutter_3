
import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sophia Martinez",
    event: " Photoshoot",
    quote:
      "The entire experience was absolutely magical! From the planning to the final portraits, every detail was perfect. I felt like a princess, and the photos turned out even more beautiful than I imagined. Memories I will cherish forever!",
  },
  {
    name: "Isabella Garcia",
    event: "Portrait Photography",
    quote:
      "I was amazed by the creativity and attention to detail. The photoshoot was so much fun, and the final images looked like they belonged in a magazine. I couldn't have asked for a better experience!",
  },
  {
    name: "Olivia Johnson",
    event: " Photoshoot",
    quote:
      "Every moment felt special. The photographer made me feel comfortable and confident throughout the session. The final album is stunning, and my family absolutely loves it!",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  const previous = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const next = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#080612] px-6 py-24 sm:px-10 lg:px-14 lg:py-32">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-60" />

      <div className="relative z-10 mx-auto max-w-300">

        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 font-Titan text-base text-accent">
            Kind words from our clients
          </p>

          <h2 className="font-Titan text-4xl italic uppercase lg:text-5xl">
            Their stories
          </h2>
        </div>

        {/* Testimonial */}
        <div className="mx-auto max-w-4xl text-center">

          <Quote
            size={45}
            strokeWidth={1}
            className="mx-auto mb-8 text-accent"
          />

          {/* Stars */}
          <div className="mb-8 flex justify-center gap-1 text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={15} fill="currentColor" />
            ))}
          </div>

          {/* Quote */}
          <p className="min-h-40 font-serif text-xl italic leading-relaxed sm:text-2xl md:text-3xl">
            "{current.quote}"
          </p>

          {/* Client details */}
          <div className="mt-10">
            <h3 className="font-Titan text-lg text-accent">
              {current.name}
            </h3>

            <p className="mt-1 font-Titan text-xs uppercase tracking-widest text-white/50">
              {current.event}
            </p>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              onClick={previous}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-text"
            >
              <ArrowLeft size={18} />
            </button>

            <span className="font-Titan text-xs tracking-widest text-white/50">
              0{activeIndex + 1} / 0{testimonials.length}
            </span>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-all hover:border-accent hover:bg-accent hover:text-text"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
