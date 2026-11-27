
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  X,
  Check,
  Clock3,
  Camera,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Service {
  id: number;
  name: string;
  description: string;
  image: string;
  color: string;
}

interface Package {
  name: string;
  price: string;
  session: string;
  delivery: string;
  description: string;
  features: string[];
  popular?: boolean;
}

const services: Service[] = [
  {
    id: 1,
    name: "Wedding Photography",
    description:
      "Capture every special moment of your wedding, from intimate ceremonies to grand celebrations, with timeless photography that tells your unique love story.",
    image: "/images/wedding-service.webp",
    color: "#FCE613",
  },
  {
    id: 2,
    name: "Event Photography",
    description:
      "Professional event photography capturing the atmosphere, key moments and candid details of your corporate events and private celebrations.",
    image: "/images/event-services.webp",
    color: "#B5C9BE",
  },
  {
    id: 3,
    name: "Portrait Photography",
    description:
      "Natural portraits tailored to your personality and style, from individual sessions to professional headshots, with flattering lighting and authentic expressions.",
    image: "/images/client-1.webp",
    color: "#E8B99B",
  },
  {
    id: 4,
    name: "Commercial Photography",
    description:
      "Distinctive commercial photography showcasing your products, brand identity and creative vision through striking visuals that make your business stand out.",
    image: "/images/camera-blog4.webp",
    color: "#D8A6C9",
  },
];

const packages: Package[] = [
  {
    name: "Essential",
    price: "€150",
    session: "1 hour",
    delivery: "5–7 business days",
    description: "A simple and beautiful photography experience.",
    features: [
      "One photography session",
      "One shooting location",
      "Professional posing guidance",
      "10 professionally edited photos",
      "High-resolution digital files",
      "Private online gallery",
    ],
  },
  {
    name: "Premium",
    price: "€300",
    session: "2 hours",
    delivery: "7–10 business days",
    description: "More time and creativity to capture every detail.",
    popular: true,
    features: [
      "Extended photography session",
      "Up to 2 shooting locations",
      "Outfit changes allowed",
      "25 professionally edited photos",
      "Advanced photo retouching",
      "Private online gallery",
      "Print-ready high-resolution files",
    ],
  },
  {
    name: "Luxury",
    price: "€500",
    session: "4 hours",
    delivery: "10–14 business days",
    description: "A complete and personalized photography experience.",
    features: [
      "Extended photography coverage",
      "Multiple shooting locations",
      "Personalized photoshoot planning",
      "50 professionally edited photos",
      "Premium photo retouching",
      "Private online gallery",
      "Premium photo album",
      "Priority image delivery",
    ],
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    if (!selectedService) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080612] px-6 py-28 text-[#F4E8DF] sm:px-10 lg:px-14 lg:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-70" />

      <div className="relative z-10 mx-auto max-w-375">

        {/* Heading */}
        <div className="mb-16">
          <h1 className="max-w-4xl font-Serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Some moments happen once,
            <br />
            Their stories last forever,
            <br />
            <span className="bg-accent px-1 text-text">
              Your vision is our focus.
            </span>
          </h1>
        </div>

        {/* Services */}
        <div className="space-y-16 lg:space-y-8">
          {services.map((service, index) => {
            const isReversed = index % 2 !== 0;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                className="group grid w-full cursor-pointer items-center gap-8 text-left lg:grid-cols-2 lg:gap-20"
              >
                {/* Image */}
                <div
                  className={`flex justify-center ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative w-full max-w-95">
                    <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-white/40" />

                    <img
                      src={service.image}
                      alt={service.name}
                      className="relative aspect-4/3 w-full -rotate-2 rounded-xl object-cover"
                    />
                  </div>
                </div>

                {/* Description */}
                <div
                  className={`flex flex-col justify-center ${
                    isReversed
                      ? "lg:order-1 lg:items-start lg:pl-16"
                      : "lg:order-2 lg:items-start lg:pl-16"
                  }`}
                >
                  <h2 className="mb-4 w-fit font-Titan text-xl uppercase text-[#080612] sm:text-2xl">
                    <span
                      className="px-1"
                      style={{ backgroundColor: service.color }}
                    >
                      {service.name}
                    </span>
                  </h2>

                  <p className="max-w-xl font-Nunito text-sm leading-7 text-primary/70">
                    {service.description}
                  </p>

                  <span className="mt-5 flex items-center gap-2 font-Nunito text-xs font-bold uppercase tracking-widest text-accent">
                    Explore packages
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom service */}
        <div className="mt-28 border-t border-white/15 pt-12 text-center">
          <h2 className="mb-4 font-Titan text-2xl uppercase">
            Have a different vision?
          </h2>

          <p className="mx-auto mb-7 max-w-xl font-Nunito text-sm leading-7 text-white/60">
            Tell me about your project and let's create a photography
            experience tailored to your needs.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 border border-accent px-7 py-4 font-Nunito text-xs font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-text"
          >
            Discuss Your Project
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      {/* Package Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            className="relative my-auto w-full max-w-6xl border border-white/15 bg-text p-6 sm:p-9 lg:p-12"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close packages"
              className="absolute right-5 top-5 text-white/70 transition-colors hover:text-accent"
            >
              <X size={25} />
            </button>

            {/* Modal heading */}
            <div className="mb-10 pr-8 text-center">
              <p className="mb-3 font-Nunito text-xs uppercase tracking-[0.2em] text-accent">
                Find your experience
              </p>

              <h2
                id="package-modal-title"
                className="font-Titan text-2xl uppercase sm:text-3xl lg:text-4xl"
              >
                {selectedService.name}
              </h2>

              <p className="mx-auto mt-4 max-w-xl font-Nunito text-sm leading-6 text-white/55">
                Choose the package that best matches your vision.
              </p>
            </div>

            {/* Packages */}
            <div className="grid gap-5 lg:grid-cols-3">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`relative flex flex-col border p-6 ${
                    pkg.popular
                      ? "border-accent bg-accent/5"
                      : "border-white/15 bg-white/2.5"
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-accent px-4 py-1.5 font-Nunito text-[9px] font-bold uppercase tracking-widest text-text">
                      Most Popular
                    </span>
                  )}

                  <h3 className="mb-2 font-Titan text-xl uppercase">
                    {pkg.name}
                  </h3>

                  <p className="mb-6 min-h-10 font-Nunito text-xs leading-5 text-white/55">
                    {pkg.description}
                  </p>

                  <p className="mb-6 font-Titan text-4xl text-accent">
                    {pkg.price}
                  </p>

                  {/* Time details */}
                  <div className="mb-6 space-y-3 border-y border-white/15 py-5">
                    <div className="flex items-center gap-3 font-Nunito text-xs text-white/70">
                      <Camera size={16} className="text-accent" />
                      Session: {pkg.session}
                    </div>

                    <div className="flex items-center gap-3 font-Nunito text-xs text-white/70">
                      <Clock3 size={16} className="text-accent" />
                      Photo delivery: {pkg.delivery}
                    </div>
                  </div>

                  <p className="mb-5 font-Nunito text-[10px] font-bold uppercase tracking-widest">
                    What's included
                  </p>

                  <ul className="mb-8 flex-1 space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 font-Nunito text-xs leading-5 text-white/70"
                      >
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    state={{
                      service: selectedService.name,
                      package: pkg.name,
                    }}
                    className={`flex items-center justify-center gap-2 border px-4 py-3 font-Nunito text-[10px] font-bold uppercase tracking-widest transition-colors ${
                      pkg.popular
                        ? "border-accent bg-accent text-[#080612] hover:bg-transparent hover:text-accent"
                        : "border-white/25 text-white hover:border-accent hover:bg-accent hover:text-[#080612]"
                    }`}
                  >
                    Select Package
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center font-Nunito text-[10px] leading-5 text-white/40">
              Session durations and delivery estimates are indicative and can
              vary depending on the project.
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
