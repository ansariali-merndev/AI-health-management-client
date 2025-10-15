export const Analysis = () => {
  return (
    <section className="py-20">
      <div className="mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Share Your Thoughts</h2>
        <p className="mb-6 text-gray-700">
          Express what's on your mind below. Our emotional analysis tool will
          help you understand your feelings and provide insights.
        </p>
        <textarea
          className="w-full p-4 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={5}
          name="text"
          placeholder="Start typing your thoughts here..."
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition cursor-pointer">
          Analyze
        </button>

        <div
          className="mt-8 bg-white p-6 rounded-lg text-left"
          style={{ boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}
        >
          <h3 className="text-xl font-bold mb-2">Analysis Result:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div className="p-4 bg-blue-100 rounded-lg">
              <p className="font-semibold">Happiness</p>
              <p>--%</p>
            </div>
            <div className="p-4 bg-red-100 rounded-lg">
              <p className="font-semibold">Sadness</p>
              <p>--%</p>
            </div>
            <div className="p-4 bg-yellow-100 rounded-lg">
              <p className="font-semibold">Anger</p>
              <p>--%</p>
            </div>
            <div className="p-4 bg-purple-100 rounded-lg">
              <p className="font-semibold">Stress</p>
              <p>--%</p>
            </div>
            <div className="p-4 bg-green-100 rounded-lg">
              <p className="font-semibold">Calmness</p>
              <p>--%</p>
            </div>
            <div className="p-4 bg-indigo-100 rounded-lg">
              <p className="font-semibold">Motivation</p>
              <p>--%</p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="font-semibold">Dominant Emotion:</p>
            <p>--</p>
            <p className="mt-2 font-semibold">Suggestion:</p>
            <p>--</p>
          </div>
        </div>
      </div>
    </section>
  );
};
