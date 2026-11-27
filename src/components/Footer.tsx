const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-text px-6 pt-7 text-primary md:px-12">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-70" />

      <div className="relative z-10 py-3">
        <p className="text-center font-Titan text-xl text-primary">
          © 2026
          <span className="ml-4 font-Titan text-xl font-bold uppercase text-accent">
            Shutter
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;