import {
  SiPinterest,
  SiInstagram,
  SiFacebook
} from "@icons-pack/react-simple-icons";

const socialLinks = [
  {
    name: "Pinterest",
    url: "https://www.pinterest.com/yourusername",
    icon: SiPinterest,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/yourusername",
    icon: SiInstagram,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/yourusername",
    icon: SiFacebook,
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080612] px-6 py-28 text-[#f4e8df] sm:px-10 lg:min-h-162.5 lg:px-14 lg:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-70" />

      <div className="relative z-10 mx-auto max-w-375">

        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="mb-2 font-Titan text-sm text-accent lg:text-base">
            see things differently
          </p>

          <h2 className="font-Titan text-3xl italic uppercase leading-tight lg:text-5xl">
            about me
          </h2>
        </div>

        {/* Main content */}
        <div className="relative flex items-center justify-center">

          {/* Left image */}
          <div className="absolute -left-4 top-1/2 hidden w-36 -translate-y-1/2 -rotate-12 overflow-hidden md:block lg:left-0 lg:w-44">
            <img
              src="/images/client-1.webp"
              alt="Creative photography"
              className="aspect-3/4 w-full object-cover"
            />
          </div>

          {/* Description */}
          <p className="max-w-175 text-center font-Serif text-xl italic leading-normal sm:text-2xl md:text-3xl lg:px-10">
            I capture raw emotions, subtle moments, and untold stories that make life beautiful. Every image I create is more than just a picture, it's a reflection of genuine feelings, fleeting expressions, and connections that deserve to be remembered.
          </p>

          {/* Right image */}
          <div className="absolute -right-4 top-1/2 hidden w-36 -translate-y-1/2 rotate-12 overflow-hidden md:block lg:right-0 lg:w-44">
            <img
              src="/images/gallery-7.webp"
              alt="Creative portrait photography"
              className="aspect-3/4 w-full object-cover"
            />
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${social.name} profile`}
                className="group flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 hover:border-accent hover:bg-accent hover:text-[#080612]"
              >
                {typeof Icon === "string" ? (
                  <span className="text-xl font-bold">P</span>
                ) : (
                  <Icon size={20} strokeWidth={1.7} />
                )}
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
