function Features() {
  const features = [
    {
      title: "Skill Exchange",
      description: "Teach what you know and learn what you love."
    },
    {
      title: "Verified Profiles",
      description: "Build trust through verified users and authentic profiles."
    },
    {
      title: "AI Recommendations",
      description: "Get personalized skill swap suggestions powered by AI."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Why Choose SkillSwap?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Everything you need to connect, learn, and grow.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-blue-600">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Features;