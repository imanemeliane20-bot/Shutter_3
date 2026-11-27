
import { ArrowUpRight } from "lucide-react";
import About from "./About";
import Steps from "./Steps";
import Testimonials from "./Testimonials";
import FAQSection from "./FAQSection";






const Mark = ({ size = 55, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Vertical brush stroke */}
    <path
      d="M52 10 C49 25 48 39 47 50 C46 64 47 78 45 90"
      stroke="currentColor"
      strokeWidth="15"
      strokeLinecap="round"
    />

    {/* Horizontal brush stroke */}
    <path
      d="M12 54 C29 52 39 49 51 50 C65 51 78 48 89 47"
      stroke="currentColor"
      strokeWidth="14"
      strokeLinecap="round"
    />
  </svg>
);



const Hero = () => {
  const categories = [
    "COMMERCIAL PHOTOGRAPHY",
    "PRODUCT PHOTOGRAPHY",
    "WEDDING PHOTOGRAPHY",
    "LANDSCAPE PHOTOGRAPHY",
    "BRANDING PHOTOGRAPHY",
  ];

  return (
    <div>
         <section className="relative min-h-screen pt-20 overflow-hidden bg-[#100706] text-[#f4e8df]">
      {/* Background glow */}
      <div className="absolute inset-0  bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#2A0D2A_45%,#080612_100%)]" />
      {/* Main hero */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100svh-125px)] max-w-375 flex-col items-center px-4 pb-2 pt-10 lg:px-8 sm:pt-14">

        {/* Headline */}
        <h1 className="relative font-Titan z-20 text-center text-4xl lg:text-5xl italic uppercase leading-none tracking-wider">
            Capturing moments
          
          <br />
          that <span className="text-accent">last forever</span>
        </h1>

        {/* Side image - left */}
        <div className="absolute -left-22.5 top-[38%] hidden h-82.5 w-52.5 rotate-5 overflow-hidden opacity-50 lg:block lg:-left-7.5">
          <img
            src=
            
            "/images/client-1.webp"
            alt="Wedding photography"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Side image - right */}
        <div className="absolute -right-25 top-[38%] hidden h-82.5 w-52.5 rotate-3 overflow-hidden opacity-40 md:block lg:-right-7.5">
          <img
            src="/images/gallery-7.webp"
            alt="Portrait photography"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Side titles */}
        <span className="absolute font-Titan left-6.25 top-[65%] hidden -rotate-6 text-5xl italic text-white/40 md:block lg:left-5">
          Portraits
        </span>

        <span className="absolute -right-6.25 top-[65%] hidden rotate-6 font-Titan text-5xl italic text-white/40 md:block lg:right-5">
          Weddings
        </span>

        {/* Central portrait */}
        <div className="relative mt-8 w-50 lg:mt-10 lg:w-80">
          <div className="aspect-3/4 overflow-hidden bg-accent">
            <img
              src="/images/about-photographer.webp"
              alt="Featured portrait"
              className="h-full w-full object-cover"
            />
          </div>

          <a
            href="/portfolio"
            aria-label="Explore portfolio"
            className="absolute -bottom-5 left-1/2 flex h-12 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-text transition-all duration-300 hover:scale-110 hover:bg-text hover:text-accent"
          >
            <ArrowUpRight size={25} />
          </a>
        </div>

        {/* Photographer label */}
        <span className="absolute font-Titan bottom-12 left-6 text-[10px] tracking-wider sm:left-10 lg:left-14">
          PHOTOGRAPHER
        </span>

       
      </main>

      {/* Bottom categories ticker */}
      <div className="relative z-10 overflow-hidden pb-5">
        <div className="flex w-max animate-[scroll_30s_linear_infinite] items-center gap-8">
          {[...categories, ...categories].map((category, index) => (
            <div
              key={index}
              className="flex items-center gap-8 whitespace-nowrap text-xs tracking-wide text-white/70 font-Titan lg:text-lg"
            >
              <Mark
                size={20}
                className="text-accent shrink-0"
                
              />
              {category}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
    <About />
    <Steps />
    <Testimonials />
    <FAQSection />
    </div>
   
  );
};

export default Hero;
