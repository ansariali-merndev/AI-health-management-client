export const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-4">
        Welcome to Serena AI
      </h1>
      <p className="text-base md:text-lg lg:text-xl mb-6 max-w-2xl">
        Your AI-powered emotional journal. Track your moods, visualize your
        emotional graph, and get daily suggestions for a happier, healthier
        mind.
      </p>
      <a
        href="#journal"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
      >
        Explore Dashboard
      </a>

      <p className="mt-10 text-gray-600 text-lg animate-bounce">
        Scroll down to analyze now
      </p>
    </section>
  );
};
