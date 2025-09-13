export default function HeroSection() {
  return (
    <section
      className="relative text-center py-20 text-white overflow-hidden"
      style={{
        background: "linear-gradient(-45deg, #6366f1, #a855f7, #3b82f6, #9333ea)",
        backgroundSize: "400% 400%",
        animation: "gradientMove 15s ease infinite",
      }}
    >
      <div className="absolute top-10 left-10 w-40 h-40 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <h1 className="relative text-4xl md:text-5xl font-bold z-10">
        Welcome to Our LMS
      </h1>
      <p className="relative mt-4 text-lg max-w-2xl mx-auto z-10">
        Learn from the best courses, anytime, anywhere.
      </p>
    </section>
  );
}
