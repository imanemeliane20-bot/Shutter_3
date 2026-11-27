
import { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const faqCategories = ["General", "Booking", "Delivery & Pricing"];

const featuredArticles = [
  {
    title: "The Art of Capturing Genuine Emotions",
    category: "Photography Tips",
    image: "/images/hero-camera-blog1.webp",
    slug: "capturing-genuine-emotions",
  },
  {
    title: "Finding Beauty in Everyday Moments",
    category: "Creative Photography",
    image: "/images/film-camera-blog6.webp",
    slug: "beauty-in-everyday-moments",
  },
  {
    title: "Behind the Lens: My Creative Process",
    category: "Behind the Scenes",
    image: "/images/camera-blog4.webp",
    slug: "my-creative-process",
  },
];

const faqData: Record<string, { question: string; answer: string }[]> = {
  General: [
    {
      question: "What types of photography do you offer?",
      answer:
        "I offer portrait, wedding, event, lifestyle and commercial photography, with each session tailored to your needs.",
    },
    {
      question: "Where are you based, and do you travel?",
      answer:
        "I'm based in [Your City] and available for photography sessions in surrounding areas and selected destinations.",
    },
    {
      question: "What is your photography style?",
      answer:
        "My approach combines natural moments, creative composition and attention to detail to create authentic images.",
    },
    {
      question: "What camera and equipment do you use?",
      answer:
        "I work with professional cameras, lenses and lighting equipment to achieve high-quality results in different shooting conditions.",
    },
  ],
  Booking: [
    {
      question: "How can I book a photography session?",
      answer:
        "You can contact me through the contact form or WhatsApp. We'll discuss your project and find a suitable date.",
    },
    {
      question: "How far in advance should I book?",
      answer:
        "For weddings and major events, booking several weeks or months ahead is recommended. For smaller sessions, availability may be more flexible.",
    },
    {
      question: "Can I request a specific location?",
      answer:
        "Absolutely. We can discuss your preferred location and choose a setting that suits the style of your photos.",
    },
  ],
  "Delivery & Pricing": [
    {
      question: "How much does a photography session cost?",
      answer:
        "Pricing depends on the type of session, duration, location and deliverables. Contact me for a personalized quote.",
    },
    {
      question: "How long does photo delivery take?",
      answer:
        "Delivery time depends on the project. I'll provide an estimated timeline when we confirm your booking.",
    },
    {
      question: "How will I receive my photographs?",
      answer:
        "Your edited photographs will be delivered through a private online gallery where you can view and download them.",
    },
  ],
};

const FAQSection = () => {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const questions = faqData[activeCategory];
  return (
   <section
  id="FAQ"
  className="relative overflow-hidden bg-[#080612] px-6 py-2 lg:py-2"
>
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#4C154C_0%,#200D24_45%,#080612_100%)] opacity-80" />

  <div className="relative z-10 mx-auto grid max-w-250 gap-16 lg:gap-20">
      <div className="mx-auto grid max-w-250 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

        {/* LEFT: FEATURED PHOTOGRAPHY ARTICLES */}
        <div className="flex flex-col">

          <div
            className="mb-5 flex items-center justify-between"
          >
            <h2 className="font-Titan text-xl lg:text-3xl font-base text-accent">
              From Behind the Lens
            </h2>
          </div>

          {/* Articles */}
          <div
         
       
            className="space-y-5"
          >
            {featuredArticles.map((article) => (
              <div
                key={article.slug}
              >
                <Link
                  to={`/blog/${article.slug}`}
                  className="group grid min-h-36 max-h-45 grid-cols-[40%_1fr] overflow-hidden border border-white transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="h-full min-h-36 w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center gap-3 p-4 md:p-6">
                    <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-text">
                      {article.category}
                    </span>

                    <h3 className="font-Titan text-md font-base leading-snug md:text-xl">
                      {article.title}
                    </h3>

                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider group-hover:text-accent transition-colors">
                      Read article
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Read more */}
          <div
            className="mt-3 w-fit"
          >
            <Link
              to="/blog"
              className="flex items-center gap-3 rounded-lg bg-accent px-3 py-2 font-Titan text-xl font-base text-text transition-colors hover:bg-accent/90"
            >
              Read More Blogs
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        {/* RIGHT: FAQ */}
        <div>

          {/* Heading */}
          <h2
            className="mb-12 font-Titan text-accent text-xl lg:text-3xl"
          >
            Frequently Asked Questions
          </h2>

          {/* Categories */}
          <div
            className="mb-10 flex flex-wrap gap-x-7 gap-y-4 border-text/20"
          >
            {faqCategories.map((category) => (
              <button
                key={category}
            
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setOpenQuestion(null);
                }}
                className={`relative cursor-pointer pb-4 font-Titan text-lg font-base transition-colors md:text-xl ${
                  activeCategory === category
                    ? "text-accent"
                    : "text-primary/80 hover:text-primary/90"
                }`}
              >
                {category}

                {activeCategory === category && (
                  <span/>
                )}
              </button>
            ))}
          </div>

          {/* Questions */}
          <div
            key={activeCategory}
          >
            {questions.map((item, index) => {
              const isOpen = openQuestion === index;

              return (
                <div
                  key={item.question}
                  className="border-b border-text/30"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-8 text-left"
                  >
                    <span className="font-Titan text-lg font-base lg:text-xl">
                      {item.question}
                    </span>

                    <span
                      className="shrink-0"
                    >
                      <ChevronDown
                        size={24}
                        className={isOpen ? "text-accent" : ""}
                      />
                    </span>
                  </button>

                 
                    {isOpen && (
                      <div
                        key="answer"
                       className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-8 pr-8 font-Serif text-lg leading-7 text-white/70">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default FAQSection;
