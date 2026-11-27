
import { useState } from "react";


const steps = [
  {
    number: "01",
    title: "Consultation & Planning",
    description:
      "We begin with a one-on-one consultation to create a photoshoot that reflects your personality and vision. From choosing stunning locations to wardrobe styling and professional beauty recommendations, every detail is carefully planned for a luxurious experience.",
  },
  {
    number: "02",
    title: "Creative Shoot",
    description:
      "Step into the spotlight with a luxury photoshoot designed to make you feel like royalty. With expert posing guidance, cinematic lighting, and breathtaking backdrops, we transform your moments into stunning, magazine-worthy portraits.",
  },
  {
    number: "03",
    title: "Portrait Reveal & Selection",
    description:
      "Experience the magic of your portraits during a private VIP reveal session. Enjoy a cinematic presentation of your favorite moments and select the images that best capture your experience.",
  },
  {
    number: "04",
    title: "Delivery of Final Memories",
    description:
      "Your finished photographs are delivered in high resolution through a private online gallery, ready to download, share, print, and keep for years to come.",
  },
];

const Steps = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#080612] px-6 py-24 text-[#f4e8df] sm:px-10 lg:px-14 lg:py-32">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#2A0D2A_0%,#140A19_45%,#080612_100%)] opacity-70" />

      <div className="relative z-10 mx-auto max-w-375">

        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 font-Titan text-sm lg:text-base tracking-wide text-accent">
         From Initial Consultation to 
          </p>

          <h2 className="font-Titan text-3xl lg:text-5xl italic uppercase leading-tight ">
            Final Delivery
          </h2>

          <p className="mx-auto mt-5 max-w-md font-Titan text-[13px] leading-relaxed text-white/55">
            A simple and transparent process to make your photography
            experience seamless, from the first conversation to the final image.
          </p>
        </div>

        {/* Steps */}
        <div className="px-[10vw]">
          {steps.map((step, index) => {
            const isOpen = activeStep === index;

            return (
              <div
                key={step.number}
                className="border-b border-dashed border-white/20"
              >
                {/* Clickable row */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="group flex cursor-pointer w-full items-center justify-between gap-5 py-7 text-left sm:py-9"
                >
                  <div className="flex min-w-0 items-center gap-5 sm:gap-10">
                    <h3
                      className={`font-Titan text-md transition-colors duration-300 lg:text-3xl ${
                        isOpen
                          ? "text-accent"
                          : "text-white group-hover:text-accent"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>

                  {/* More info button */}
                  <span
                    className={`flex shrink-0 font-Titan items-center gap-2 rounded-full border px-4 py-2 text-[10px] transition-all duration-300 sm:px-5 sm:text-xs ${
                      isOpen
                        ? "border-accent bg-accent text-[#080612]"
                        : "border-white/25 text-white/70 group-hover:border-accent group-hover:text-accent"
                    }`}
                  >
                    {isOpen ? "Close" : "More Info"}

                  </span>
                </button>

                {/* Expandable description */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-8 pl-1 md:pl-10">
                      <p className="max-w-2xl font-Serif text-sm leading-7 text-white/60 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Steps;
