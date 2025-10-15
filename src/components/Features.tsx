export const Features = () => {
  return (
    <section className="pb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Emotion Analysis</h2>
          <p>
            AI detects your daily emotions and shows them in a structured graph.
          </p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Daily Suggestions</h2>
          <p>
            Get personalized suggestions to improve your mood and mental
            fitness.
          </p>
        </div>
        <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold mb-2">Track Your Progress</h2>
          <p>
            Visualize weekly or monthly emotion trends and notice your mental
            growth.
          </p>
        </div>
      </div>
    </section>
  );
};
