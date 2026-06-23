import { motion } from "framer-motion";
import plane from "../assets/plane-1.png";

export default function MinimalHero() {
  const handleScrollTo = (id) => {
    const element = document.querySelector(id);

    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${plane})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A66C2]/50 via-[#0A66C2]/20 to-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full mt-15"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse mt-5" />
            Explore • Discover • Travel
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white"
        >
          Discover Your <br />
          Dream{" "}
          <span className="text-sky-300">
            Destination
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-white/90 leading-8"
        >
          Book flights, visa services, tour packages, travel insurance,
          passport assistance, cruise holidays and unforgettable travel
          experiences—all in one place.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-5"
        >
          <button
            onClick={() => handleScrollTo("#services")}
            className="px-8 py-4 rounded-full bg-[#0A66C2] hover:bg-[#0954a1] text-white font-semibold transition-all duration-300 shadow-xl hover:scale-105"
          >
            Explore Services
          </button>

          <button
            onClick={() => handleScrollTo("#contact")}
            className="px-8 py-4 rounded-full border border-white/40 bg-white/10 backdrop-blur-md text-white font-semibold hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact Us
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-6 mt-14"
        >
          {[
            {
              number: "150+",
              title: "Destinations",
            },
            {
              number: "10K+",
              title: "Happy Travelers",
            },
            {
              number: "99%",
              title: "Visa Success",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl px-8 py-6 min-w-[150px]"
            >
              <h2 className="text-3xl font-bold text-sky-300">
                {item.number}
              </h2>

              <p className="text-sm text-white/80 mt-2">
                {item.title}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            y: [0, 10, 0],
          }}
          transition={{
            delay: 1,
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute bottom-8 flex flex-col items-center"
        >
          <span className="text-white/70 text-xs tracking-[4px] uppercase mb-3">
            Scroll
          </span>

          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex justify-center">
            <div className="w-1.5 h-3 bg-white rounded-full mt-2 animate-bounce" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}