
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/yourusername",
  },
  {
    name: "Pinterest",
    url: "https://www.pinterest.com/yourusername",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/yourusername",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/yourusername",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center overflow-hidden bg-text px-6 py-4 text-primary sm:px-10 lg:px-14"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-60" />

      <div className="relative z-10 mx-[15vw] flex w-full max-w-375 items-center justify-center gap-14 lg:gap-20">

        {/* LEFT: CONTACT INFORMATION */}
        <div className="flex flex-col justify-center">

          {/* Heading */}
          <div className="mb-16">
            <p className="mb-4 font-Titan text-xs uppercase tracking-[0.25em] text-accent">
              Get in touch
            </p>

            <h1 className="font-Titan text-5xl italic sm:text-6xl lg:text-7xl">
              Contact
            </h1>
          </div>

          {/* Email */}
          <div className="mb-8">
            <a
              href="mailto:hello@shutter.com"
              className="group flex w-fit items-center gap-3 font-Serif text-xl transition-colors hover:text-accent sm:text-2xl"
            >
              hello@shutter.com
              <ArrowUpRight
                size={20}
                className="opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
              />
            </a>
          </div>

          {/* Phone */}
          <div className="mb-12">
            <a
              href="tel:+000000000000"
              className="font-Serif text-xl transition-colors hover:text-accent sm:text-2xl"
            >
              +00 000 000 000
            </a>
          </div>

          {/* Social Media */}
          <div>
            <p className="mb-5 font-Titan text-xs uppercase tracking-[0.2em] text-white/60">
              Follow my work
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="group flex items-center gap-2 font-Nunito text-sm text-primary/75 transition-colors hover:text-accent"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT: IMAGE */}
        <div className="flex items-center justify-center">
          <div className="relative w-full overflow-hidden border border-white">
            <img
              src="/images/gallery-4.webp"
              alt="Photographer working behind the camera"
              className="max-h-[75vh] w-full object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
